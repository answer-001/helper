const bank = Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : [];

const els = {
  total: document.querySelector("#totalCount"),
  done: document.querySelector("#doneCount"),
  accuracy: document.querySelector("#accuracyCount"),
  shuffle: document.querySelector("#shuffleBtn"),
  modeTabs: document.querySelector(".mode-tabs"),
  search: document.querySelector("#searchInput"),
  category: document.querySelector("#categorySelect"),
  categoryTag: document.querySelector("#categoryTag"),
  counter: document.querySelector("#counterText"),
  question: document.querySelector("#questionText"),
  answerArea: document.querySelector("#answerArea"),
  answerCard: document.querySelector("#answerCard"),
  answerText: document.querySelector("#answerText"),
  prev: document.querySelector("#prevBtn"),
  show: document.querySelector("#showBtn"),
  next: document.querySelector("#nextBtn"),
};

const storeKey = "embedded-interview-progress-v1";
const progress = JSON.parse(localStorage.getItem(storeKey) || "{}");
let state = {
  mode: "qa",
  index: Number(localStorage.getItem("embedded-interview-index") || 0),
  search: "",
  category: "全部",
  answered: false,
};

const punctuation = /[，。；：、（）()《》“”"'.！？?!\s/\\+\-_=,;:[\]{}<>|]+/g;
const stopWords = new Set(["什么", "如何", "通过", "进行", "实现", "使用", "一个", "以及", "区别", "核心", "方式", "步骤", "配置", "函数", "数据"]);

function saveProgress() {
  localStorage.setItem(storeKey, JSON.stringify(progress));
}

function categories() {
  return ["全部", ...Array.from(new Set(bank.map((item) => item.category || "综合")))];
}

function filteredBank() {
  const keyword = state.search.trim().toLowerCase();
  return bank.filter((item) => {
    const inCategory = state.category === "全部" || item.category === state.category;
    if (!inCategory) return false;
    if (!keyword) return true;
    return `${item.question} ${item.answer} ${item.category}`.toLowerCase().includes(keyword);
  });
}

function clampIndex(list) {
  if (!list.length) return 0;
  if (state.index >= list.length) state.index = list.length - 1;
  if (state.index < 0) state.index = 0;
  return state.index;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function firstSentence(text) {
  const cleaned = text.replace(/\n/g, " ").trim();
  const match = cleaned.match(/^.{16,120}?[。；;！!]/);
  return match ? match[0] : cleaned.slice(0, 110);
}

function keywords(text, limit = 6) {
  const parts = text
    .replace(/[A-Za-z][A-Za-z0-9_+\-.]*/g, (word) => ` ${word} `)
    .split(punctuation)
    .map((part) => part.trim())
    .filter((part) => part.length >= 2 && part.length <= 22 && !stopWords.has(part));
  return Array.from(new Set(parts)).slice(0, limit);
}

function shuffle(values) {
  return [...values].sort(() => Math.random() - 0.5);
}

function distractors(item, correct) {
  const pool = bank
    .filter((entry) => entry.id !== item.id)
    .flatMap((entry) => keywords(entry.answer, 3))
    .filter((word) => word !== correct);
  return shuffle(Array.from(new Set(pool))).slice(0, 3);
}

function mark(item, ok) {
  const old = progress[item.id] || { attempts: 0, correct: 0 };
  progress[item.id] = {
    attempts: old.attempts + 1,
    correct: old.correct + (ok ? 1 : 0),
  };
  saveProgress();
  renderStats();
}

function renderStats() {
  const entries = Object.values(progress);
  const attempts = entries.reduce((sum, item) => sum + item.attempts, 0);
  const correct = entries.reduce((sum, item) => sum + item.correct, 0);
  els.total.textContent = bank.length;
  els.done.textContent = Object.keys(progress).length;
  els.accuracy.textContent = attempts ? `${Math.round((correct / attempts) * 100)}%` : "0%";
}

function showAnswer() {
  els.answerCard.classList.remove("hidden");
  els.show.textContent = "已显示";
}

function renderQa(item) {
  els.answerArea.innerHTML = `
    <textarea class="self-answer" placeholder="先自己想一遍，再点“看答案”。"></textarea>
    <div class="qa-grade hidden">
      <button class="judge-button" type="button" data-qa="true">会了</button>
      <button class="judge-button" type="button" data-qa="false">再练</button>
      <p class="feedback"></p>
    </div>
  `;
  els.answerArea.querySelectorAll("[data-qa]").forEach((button) => {
    button.addEventListener("click", () => {
      const ok = button.dataset.qa === "true";
      els.answerArea.querySelectorAll("[data-qa]").forEach((itemButton) => {
        itemButton.disabled = true;
        if (itemButton.dataset.qa === "true") itemButton.classList.add("correct");
      });
      button.classList.toggle("wrong", !ok);
      els.answerArea.querySelector(".feedback").textContent = ok ? "这题记住了。" : "已记录，后面再刷一遍。";
      els.answerArea.querySelector(".feedback").className = `feedback ${ok ? "good" : "bad"}`;
      mark(item, ok);
    });
  });
}

function renderChoice(item) {
  const correct = keywords(item.answer, 1)[0] || "参考答案";
  const options = shuffle([correct, ...distractors(item, correct)]).slice(0, 4);
  els.answerArea.innerHTML = `
    <p class="feedback">选择最贴近参考答案的关键词。</p>
    ${options.map((option) => `<button class="option-button" type="button" data-value="${escapeHtml(option)}">${escapeHtml(option)}</button>`).join("")}
  `;
  els.answerArea.querySelectorAll(".option-button").forEach((button) => {
    button.addEventListener("click", () => {
      const ok = button.dataset.value === correct;
      els.answerArea.querySelectorAll(".option-button").forEach((itemButton) => {
        itemButton.disabled = true;
        if (itemButton.dataset.value === correct) itemButton.classList.add("correct");
      });
      button.classList.toggle("wrong", !ok);
      els.answerArea.querySelector(".feedback").textContent = ok ? "选对了，记忆点抓得很准。" : `这题的关键词更接近：${correct}`;
      els.answerArea.querySelector(".feedback").className = `feedback ${ok ? "good" : "bad"}`;
      mark(item, ok);
      showAnswer();
    });
  });
}

function renderJudge(item) {
  const correct = keywords(item.answer, 1)[0] || "";
  const wrong = distractors(item, correct)[0] || "低功耗";
  const trueStatement = firstSentence(item.answer);
  const statement = Math.random() > 0.5 && correct
    ? trueStatement.replace(correct, wrong)
    : trueStatement;
  const isTrue = statement === trueStatement;
  els.answerArea.innerHTML = `
    <div class="blank-question">${escapeHtml(statement)}</div>
    <button class="judge-button" type="button" data-value="true">正确</button>
    <button class="judge-button" type="button" data-value="false">错误</button>
    <p class="feedback"></p>
  `;
  els.answerArea.querySelectorAll(".judge-button").forEach((button) => {
    button.addEventListener("click", () => {
      const ok = (button.dataset.value === "true") === isTrue;
      els.answerArea.querySelectorAll(".judge-button").forEach((itemButton) => {
        itemButton.disabled = true;
        if ((itemButton.dataset.value === "true") === isTrue) itemButton.classList.add("correct");
      });
      button.classList.toggle("wrong", !ok);
      els.answerArea.querySelector(".feedback").textContent = ok ? "判断正确。" : "这句和参考答案不一致。";
      els.answerArea.querySelector(".feedback").className = `feedback ${ok ? "good" : "bad"}`;
      mark(item, ok);
      showAnswer();
    });
  });
}

function renderBlank(item) {
  const key = keywords(item.answer, 1)[0] || "";
  const sentence = firstSentence(item.answer);
  const blanked = key ? sentence.replace(key, "______") : sentence;
  els.answerArea.innerHTML = `
    <div class="blank-question">${escapeHtml(blanked)}</div>
    <input class="blank-input" type="text" placeholder="填写空缺关键词">
    <button class="judge-button" type="button" data-submit-blank>提交</button>
    <p class="feedback"></p>
  `;
  const input = els.answerArea.querySelector(".blank-input");
  const submitBlank = () => {
    const value = input.value.trim().toLowerCase();
    const ok = Boolean(key) && (value === key.toLowerCase() || key.toLowerCase().includes(value));
    els.answerArea.querySelector(".feedback").textContent = ok ? "填对了。" : `参考关键词：${key || "见答案"}`;
    els.answerArea.querySelector(".feedback").className = `feedback ${ok ? "good" : "bad"}`;
    input.disabled = true;
    els.answerArea.querySelector("[data-submit-blank]").disabled = true;
    mark(item, ok);
    showAnswer();
  };
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") submitBlank();
  });
  els.answerArea.querySelector("[data-submit-blank]").addEventListener("click", submitBlank);
}

function render() {
  const list = filteredBank();
  const index = clampIndex(list);
  const item = list[index];
  localStorage.setItem("embedded-interview-index", String(index));
  els.answerCard.classList.add("hidden");
  els.show.textContent = "看答案";

  if (!item) {
    els.categoryTag.textContent = "无结果";
    els.counter.textContent = "0 / 0";
    els.question.textContent = "没有找到匹配的题目";
    els.answerArea.innerHTML = "";
    els.answerText.textContent = "";
    return;
  }

  els.categoryTag.textContent = item.category || "综合";
  els.counter.textContent = `${index + 1} / ${list.length}`;
  els.question.textContent = item.question;
  els.answerText.textContent = item.answer || "暂无答案";

  if (state.mode === "choice") renderChoice(item);
  else if (state.mode === "judge") renderJudge(item);
  else if (state.mode === "blank") renderBlank(item);
  else renderQa(item);
}

function move(offset) {
  state.index += offset;
  render();
}

function init() {
  els.category.innerHTML = categories().map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
  renderStats();
  render();

  els.modeTabs.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-mode]");
    if (!button) return;
    state.mode = button.dataset.mode;
    els.modeTabs.querySelectorAll("button").forEach((tab) => tab.classList.toggle("active", tab === button));
    render();
  });

  els.search.addEventListener("input", () => {
    state.search = els.search.value;
    state.index = 0;
    render();
  });

  els.category.addEventListener("change", () => {
    state.category = els.category.value;
    state.index = 0;
    render();
  });

  els.prev.addEventListener("click", () => move(-1));
  els.next.addEventListener("click", () => move(1));
  els.show.addEventListener("click", showAnswer);
  els.show.addEventListener("click", () => {
    const qaGrade = els.answerArea.querySelector(".qa-grade");
    if (qaGrade) qaGrade.classList.remove("hidden");
  });
  els.shuffle.addEventListener("click", () => {
    const list = filteredBank();
    state.index = Math.floor(Math.random() * Math.max(list.length, 1));
    render();
  });
}

init();
