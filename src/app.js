const state = {
  currentIndex: 0,
  answers: new Array(QUESTIONS.length).fill(null)
};

const screens = {
  start: document.querySelector("#start-screen"),
  quiz: document.querySelector("#quiz-screen"),
  result: document.querySelector("#result-screen")
};

const elements = {
  startButton: document.querySelector("#start-button"),
  backButton: document.querySelector("#back-button"),
  copyButton: document.querySelector("#copy-button"),
  restartButton: document.querySelector("#restart-button"),
  questionCount: document.querySelector("#question-count"),
  questionText: document.querySelector("#question-text"),
  optionsList: document.querySelector("#options-list"),
  progressBar: document.querySelector("#progress-bar"),
  resultTitle: document.querySelector("#result-title"),
  resultKeywords: document.querySelector("#result-keywords"),
  resultDimensions: document.querySelector("#result-dimensions"),
  resultLyric: document.querySelector("#result-lyric"),
  resultPersonality: document.querySelector("#result-personality"),
  resultRelationship: document.querySelector("#result-relationship"),
  resultBlindSpot: document.querySelector("#result-blind-spot"),
  resultShare: document.querySelector("#result-share")
};

const AXIS_LABELS = {
  energy: "能量来源",
  emotion: "情绪处理",
  relation: "关系模式",
  strategy: "生活策略",
  sensitivity: "内在敏感度",
  time: "时间取向"
};

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("screen-active"));
  screens[name].classList.add("screen-active");
}

function resetPagePosition() {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);
}

function renderQuestion() {
  const question = QUESTIONS[state.currentIndex];
  const questionNumber = state.currentIndex + 1;
  const selectedOption = state.answers[state.currentIndex];

  elements.questionCount.textContent = `${String(questionNumber).padStart(2, "0")} / ${QUESTIONS.length}`;
  elements.questionText.textContent = question.text;
  elements.progressBar.style.width = `${(questionNumber / QUESTIONS.length) * 100}%`;
  elements.backButton.disabled = state.currentIndex === 0;
  elements.optionsList.replaceChildren();

  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.dataset.optionId = option.id;
    button.textContent = option.text;

    if (selectedOption === option.id) {
      button.classList.add("option-selected");
    }

    button.addEventListener("click", () => selectOption(option.id));
    elements.optionsList.append(button);
  });
}

function focusQuestionText() {
  window.requestAnimationFrame(() => {
    resetPagePosition();

    window.setTimeout(() => {
      elements.questionText.focus({ preventScroll: true });
    }, 0);
  });
}

function selectOption(optionId) {
  if (document.activeElement) {
    document.activeElement.blur();
  }

  state.answers[state.currentIndex] = optionId;

  if (state.currentIndex === QUESTIONS.length - 1) {
    renderResult();
    showScreen("result");
    resetPagePosition();
    return;
  }

  state.currentIndex += 1;
  renderQuestion();
  focusQuestionText();
}

function goBack() {
  if (state.currentIndex === 0) return;
  state.currentIndex -= 1;
  renderQuestion();
  focusQuestionText();
}

function getRawScores() {
  const scores = Object.keys(DIMENSIONS).reduce((acc, key) => {
    acc[key] = 0;
    return acc;
  }, {});

  state.answers.forEach((answerId, index) => {
    if (!answerId) return;

    const option = QUESTIONS[index].options.find((item) => item.id === answerId);
    option.scores.forEach((scoreKey) => {
      scores[scoreKey] += 1;
    });
  });

  return scores;
}

function axisValue(scores, leftKey, rightKey) {
  const left = scores[leftKey] || 0;
  const right = scores[rightKey] || 0;
  const total = left + right;
  if (total === 0) return 0;
  return (left - right) / total;
}

function vectorFromScores(scores) {
  return Object.entries(AXES).reduce((vector, [axisName, keys]) => {
    vector[axisName] = axisValue(scores, keys[0], keys[1]);
    return vector;
  }, {});
}

function vectorFromTarget(target) {
  return Object.entries(AXES).reduce((vector, [axisName, keys]) => {
    if (target.includes(keys[0])) {
      vector[axisName] = 1;
    } else if (target.includes(keys[1])) {
      vector[axisName] = -1;
    } else {
      vector[axisName] = 0;
    }
    return vector;
  }, {});
}

function distance(userVector, targetVector) {
  return Object.keys(userVector).reduce((sum, axisName) => {
    return sum + Math.pow(userVector[axisName] - targetVector[axisName], 2);
  }, 0);
}

function tieBreaker(a, b, rawScores) {
  const preferences = [
    {
      active: rawScores.past + rawScores.attached,
      ids: ["people-come-and-go", "bicycle", "under-mount-fuji"]
    },
    {
      active: rawScores.expressive + rawScores.sensitive,
      ids: ["k-song-king-cantonese", "naked"]
    },
    {
      active: rawScores.independent + rawScores.improvising,
      ids: ["let-me-roam", "dance-in-the-dark"]
    },
    {
      active: rawScores.ordered + rawScores.future,
      ids: ["tourbillon", "bitter-melon", "today"]
    },
    {
      active: rawScores.outward + rawScores.sensitive,
      ids: ["salon"]
    }
  ].sort((left, right) => right.active - left.active);

  for (const preference of preferences) {
    const aRank = preference.ids.indexOf(a.id);
    const bRank = preference.ids.indexOf(b.id);
    if (aRank !== -1 && bRank === -1) return -1;
    if (bRank !== -1 && aRank === -1) return 1;
    if (aRank !== -1 && bRank !== -1) return aRank - bRank;
  }

  return RESULTS.indexOf(a) - RESULTS.indexOf(b);
}

function getResult() {
  const rawScores = getRawScores();
  const userVector = vectorFromScores(rawScores);

  return RESULTS
    .map((result) => ({
      ...result,
      scoreDistance: distance(userVector, vectorFromTarget(result.target))
    }))
    .sort((a, b) => {
      const difference = a.scoreDistance - b.scoreDistance;
      if (Math.abs(difference) > 0.0001) return difference;
      return tieBreaker(a, b, rawScores);
    })[0];
}

function renderResult() {
  const result = getResult();
  const rawScores = getRawScores();

  elements.resultTitle.textContent = result.title;
  elements.resultKeywords.replaceChildren();
  elements.resultDimensions.replaceChildren();
  result.keywords.forEach((keyword) => {
    const tag = document.createElement("span");
    tag.textContent = keyword;
    elements.resultKeywords.append(tag);
  });

  Object.entries(AXES).forEach(([axisName, keys]) => {
    const leftScore = rawScores[keys[0]] || 0;
    const rightScore = rawScores[keys[1]] || 0;
    const total = leftScore + rightScore;
    const leftRatio = total === 0 ? 50 : Math.round((leftScore / total) * 100);
    const dominantKey = leftScore >= rightScore ? keys[0] : keys[1];
    const dominantRatio = leftScore >= rightScore ? leftRatio : 100 - leftRatio;

    const row = document.createElement("div");
    row.className = "dimension-row";
    row.innerHTML = `
      <div class="dimension-row-header">
        <span>${AXIS_LABELS[axisName]}</span>
        <strong>${DIMENSIONS[dominantKey]} ${dominantRatio}%</strong>
      </div>
      <div class="dimension-bar" aria-hidden="true">
        <span style="width: ${leftRatio}%"></span>
      </div>
      <div class="dimension-ends">
        <span>${DIMENSIONS[keys[0]]}</span>
        <span>${DIMENSIONS[keys[1]]}</span>
      </div>
    `;
    elements.resultDimensions.append(row);
  });

  elements.resultLyric.textContent = result.lyricImage;
  elements.resultPersonality.textContent = result.personality;
  elements.resultRelationship.textContent = result.relationship;
  elements.resultBlindSpot.textContent = result.blindSpot;
  elements.resultShare.textContent = result.shareText;
}

async function copyShareText() {
  const text = elements.resultShare.textContent;
  if (!text) return;

  try {
    copyTextFallback(text);
    elements.copyButton.textContent = "已复制";
  } catch {
    try {
      await navigator.clipboard.writeText(text);
      elements.copyButton.textContent = "已复制";
    } catch {
      selectShareText();
      elements.copyButton.textContent = "已选中文案";
    }
  }

  window.setTimeout(() => {
    elements.copyButton.textContent = "复制分享文案";
  }, 1400);
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.className = "copy-buffer";
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("Copy command failed");
  }
}

function selectShareText() {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(elements.resultShare);
  selection.removeAllRanges();
  selection.addRange(range);
}

function restart() {
  state.currentIndex = 0;
  state.answers.fill(null);
  renderQuestion();
  showScreen("start");
  resetPagePosition();
}

elements.startButton.addEventListener("click", () => {
  if (document.activeElement) {
    document.activeElement.blur();
  }

  state.currentIndex = 0;
  renderQuestion();
  showScreen("quiz");
  resetPagePosition();
  focusQuestionText();
});

elements.backButton.addEventListener("click", goBack);
elements.copyButton.addEventListener("click", copyShareText);
elements.restartButton.addEventListener("click", restart);
