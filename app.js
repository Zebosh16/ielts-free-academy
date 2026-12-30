/* ==========================================================================
   IELTS Free Academy — Interactive Application Logic
   2 Packages: Base from Zero (Б01–Б06) + 5.0 → 7.0+ Help (#01–#41)
   Compliant with modern-web-guidance (<dialog closedby="any"> + Safari fallback)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "ielts_surgical_academy_mastered_v1";
  const BASE_LESSONS = (window.IELTS_LESSONS_BASE || []).map((l) => ({ ...l, pack: "base" }));
  const BOOST_LESSONS = [
    ...(window.IELTS_LESSONS_CORE || []),
    ...(window.IELTS_LESSONS_ARTICLES || [])
  ].map((l) => ({ ...l, pack: "boost" }));

  const ALL_LESSONS = [...BASE_LESSONS, ...BOOST_LESSONS];
  const CATEGORIES = window.IELTS_CATEGORIES || [];
  const SIMULATORS = window.IELTS_OFFICIAL_SIMULATORS || [];

  const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  let state = {
    activePack: "all",
    activeCategory: "all",
    searchQuery: "",
    onlyUnmastered: false,
    masteredIds: loadMastered(),
    currentLessonId: null
  };

  // DOM References
  const packSwitcher = document.getElementById("packSwitcher");
  const categoryTabs = document.getElementById("categoryTabs");
  const lessonsGrid = document.getElementById("lessonsGrid");
  const emptyState = document.getElementById("emptyState");
  const resultsSummary = document.getElementById("resultsSummary");
  const searchInput = document.getElementById("searchInput");
  const unmasteredToggle = document.getElementById("unmasteredToggle");
  const resetProgressBtn = document.getElementById("resetProgressBtn");
  const clearFiltersBtn = document.getElementById("clearFiltersBtn");
  const startBaseBtn = document.getElementById("startBaseBtn");
  const startBoostBtn = document.getElementById("startBoostBtn");
  const randomDrillBtn = document.getElementById("randomDrillBtn");
  const progressCount = document.getElementById("progressCount");
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.getElementById("progressBar");
  const simulatorsGrid = document.getElementById("simulatorsGrid");
  const toastEl = document.getElementById("toast");

  // Dialog References
  const dialog = document.getElementById("lessonDialog");
  const dialogCloseBtn = document.getElementById("dialogCloseBtn");
  const dialogNum = document.getElementById("dialogNum");
  const dialogCategory = document.getElementById("dialogCategory");
  const dialogImpact = document.getElementById("dialogImpact");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogSubtitle = document.getElementById("dialogSubtitle");
  const dialogTrap = document.getElementById("dialogTrap");
  const dialogFix = document.getElementById("dialogFix");
  const dialogModelHeading = document.getElementById("dialogModelHeading");
  const dialogModel = document.getElementById("dialogModel");
  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizFeedback = document.getElementById("quizFeedback");
  const toggleMasterBtn = document.getElementById("toggleMasterBtn");
  const copyPostBtn = document.getElementById("copyPostBtn");
  const prevLessonBtn = document.getElementById("prevLessonBtn");
  const nextLessonBtn = document.getElementById("nextLessonBtn");
  const dialogBody = document.getElementById("dialogBody");
  const dialogPracticeDesc = document.getElementById("dialogPracticeDesc");
  const dialogPracticeLink = document.getElementById("dialogPracticeLink");

  const SECTION_PRACTICE_LINKS = {
    listening: {
      label: "🎧 Открыть официальный полный тест Listening (Inspera) ↗",
      desc: "Проверь этот приём прямо в настоящем 40-вопросном аудио-тесте от IELTS.org:",
      url: "https://demo-ielts.inspera.com/player/?assessmentRunId=131012334&context=exam"
    },
    reading: {
      label: "📖 Открыть официальный полный тест Academic Reading (Inspera) ↗",
      desc: "Отработай этот приём в настоящем 60-минутном Reading (Split-Screen) от IELTS.org:",
      url: "https://demo-ielts.inspera.com/player/?assessmentRunId=131013388&context=exam"
    },
    t1: {
      label: "✍️ Открыть официальный тест Academic Writing #1 (Inspera) ↗",
      desc: "Попробуй написать Task 1 с таймером и счётчиком слов прямо на платформе IELTS.org:",
      url: "https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam"
    },
    t2: {
      label: "✍️ Открыть официальный тест Academic Writing (Task 1 + 2) ↗",
      desc: "Напиши эссе в настоящем окне экзамена IELTS со счётчиком слов и таймером:",
      url: "https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam"
    },
    speaking: {
      label: "🎙️ Открыть бесплатную официальную практику Speaking (British Council) ↗",
      desc: "Потренируйся на реальных вопросах Speaking Part 1–3 с официального сайта British Council:",
      url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/speaking"
    },
    articles: {
      label: "📖 Открыть официальный Academic Reading & Writing (IELTS.org) ↗",
      desc: "Закрепи новые сильные выражения на реальных официальных тестах IELTS.org:",
      url: "https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test"
    },
    psych: {
      label: "💻 Пройти полный официальный пробник (British Council Familiarisation) ↗",
      desc: "Проверь свой темп и спокойствие на полном компьютерном пробном тесте:",
      url: "https://takeielts.britishcouncil.org/take-ielts/prepare/ielts-on-computer/familiarisation-test"
    },
    B1: {
      label: "📚 Открыть официальную библиотеку всех 4 частей на IELTS.org ↗",
      desc: "Посмотри, как выглядят реальные задания всех 4 частей прямо на IELTS.org:",
      url: "https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test"
    },
    B2: {
      label: "✍️ Открыть официальный тест Writing Task 2 (Inspera) ↗",
      desc: "Посмотри реальное задание Task 2 и напиши план на 4 абзаца в официальном тренажёре:",
      url: "https://ielts.inspera.com/player/?assessmentRunId=189733431&context=exam"
    },
    B3: {
      label: "✍️ Открыть официальный тест Writing Task 1 (Inspera) ↗",
      desc: "Потренируйся описывать официальный график в боевом окне экзамена:",
      url: "https://ielts.inspera.com/player/?assessmentRunId=205993150&context=exam#/section/197676238/question/145423613/scorableItem/1"
    },
    B4: {
      label: "📖 Открыть официальный полный тест Academic Reading (Inspera) ↗",
      desc: "Попробуй найти первые ответы методом Scanning в настоящем официальном тесте:",
      url: "https://demo-ielts.inspera.com/player/?assessmentRunId=131013388&context=exam"
    },
    B5: {
      label: "🎧 Открыть официальный полный тест Listening (Inspera) ↗",
      desc: "Включи официальное аудио IELTS и попробуй пройти Part 1–4 без перемотки:",
      url: "https://demo-ielts.inspera.com/player/?assessmentRunId=131012334&context=exam"
    },
    B6: {
      label: "🎙️ Открыть официальные вопросы Speaking (British Council) ↗",
      desc: "Потренируй ответы на реальные вопросы Part 1, Part 2 и Part 3 с официального сайта:",
      url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/speaking"
    }
  };

  function loadMastered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveMastered() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.masteredIds]));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }

  function formatCode(lesson) {
    if (lesson && lesson.code) return lesson.code;
    return "#" + String(lesson.id).padStart(2, "0");
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
  }

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  function buildInstagramPost(lesson) {
    const cat = CAT_MAP[lesson.category];
    const catName = cat ? cat.label : "IELTS";
    const packLabel = lesson.pack === "base"
      ? "БАЗА IELTS С НУЛЯ"
      : "ПОМОЩЬ IELTS: С 5.0 К 7.0+";
    return [
      `🎯 ${packLabel} · УРОК ${formatCode(lesson)} (${catName})`,
      `${lesson.title}`,
      ``,
      `❌ ГДЕ ЧАЩЕ ВСЕГО ТЕРЯЮТ БАЛЛЫ:`,
      lesson.previewBad,
      ``,
      `✅ ТОЧНЫЙ ФИКС:`,
      lesson.previewGood,
      ``,
      `📌 ПРОСТОЕ ПРАВИЛО:`,
      stripHtml(lesson.fixHtml).slice(0, 420),
      ``,
      `💾 Сохрани пост как шпаргалку для практики!`,
      `#IELTS #IELTSAcademic #IELTSTips #StudyAbroad #FreeEducation`
    ].join("\n");
  }

  async function copyLessonPost(lesson) {
    const text = buildInstagramPost(lesson);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`📋 Пост для Урока ${formatCode(lesson)} скопирован!`);
    } catch {
      showToast("Не удалось скопировать — попробуйте ещё раз");
    }
  }

  function getPackLessons() {
    if (state.activePack === "base") return BASE_LESSONS;
    if (state.activePack === "boost") return BOOST_LESSONS;
    return ALL_LESSONS;
  }

  function getFilteredLessons() {
    const q = state.searchQuery.trim().toLowerCase();
    return getPackLessons().filter((lesson) => {
      if (state.activeCategory !== "all" && lesson.category !== state.activeCategory) {
        return false;
      }
      if (state.onlyUnmastered && state.masteredIds.has(lesson.id)) {
        return false;
      }
      if (q) {
        const haystack = [
          lesson.title,
          lesson.summary,
          lesson.previewBad,
          lesson.previewGood,
          stripHtml(lesson.trapHtml),
          stripHtml(lesson.fixHtml),
          stripHtml(lesson.modelHtml)
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }

  function updateProgressUI() {
    const total = ALL_LESSONS.length;
    const done = state.masteredIds.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    progressCount.textContent = `${done} / ${total}`;
    progressFill.style.width = `${pct}%`;
    progressBar.setAttribute("aria-valuemax", String(total));
    progressBar.setAttribute("aria-valuenow", String(done));
  }

  function updatePackSwitcherUI() {
    if (!packSwitcher) return;
    packSwitcher.querySelectorAll(".pack-card").forEach((btn) => {
      const active = btn.dataset.pack === state.activePack;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function renderCategoryTabs() {
    categoryTabs.innerHTML = "";
    const packPool = getPackLessons();

    // Hide redundant sub-pills when user is strictly inside the 6-lesson Base pack
    if (state.activePack === "base") {
      categoryTabs.style.display = "none";
      return;
    }
    categoryTabs.style.display = "flex";

    CATEGORIES.forEach((cat) => {
      if (state.activePack === "boost" && cat.id === "base") return;
      const count =
        cat.id === "all"
          ? packPool.length
          : packPool.filter((l) => l.category === cat.id).length;
      if (cat.id !== "all" && count === 0) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (state.activeCategory === cat.id ? " is-active" : "");
      btn.dataset.category = cat.id;
      btn.innerHTML = `<span>${cat.label}</span><span class="pill-count">${count}</span>`;
      btn.addEventListener("click", () => {
        state.activeCategory = cat.id;
        renderCategoryTabs();
        renderLessons();
      });
      categoryTabs.appendChild(btn);
    });
  }

  function renderLessons() {
    const packPool = getPackLessons();
    const list = getFilteredLessons();
    lessonsGrid.innerHTML = "";

    const packTitle =
      state.activePack === "base"
        ? "Пакет 1 (База с нуля)"
        : state.activePack === "boost"
        ? "Пакет 2 (Помощь с 5.0 к 7.0+)"
        : "Оба пакета";
    resultsSummary.textContent = `${packTitle} · Показано: ${list.length} из ${packPool.length}`;
    emptyState.hidden = list.length > 0;

    list.forEach((lesson) => {
      const cat = CAT_MAP[lesson.category] || { label: lesson.category, badgeClass: "cat-psych" };
      const mastered = state.masteredIds.has(lesson.id);

      const article = document.createElement("article");
      article.className = "card" + (mastered ? " is-mastered" : "");

      article.innerHTML = `
        <header>
          <div class="card-meta-left">
            <span class="lesson-num-badge">${formatCode(lesson)}</span>
            <span class="cat-badge ${cat.badgeClass}">${cat.label}</span>
          </div>
          ${mastered
            ? `<span class="mastered-pill">✓ Изучено</span>`
            : `<span class="impact-badge">${lesson.impact}</span>`}
        </header>
        <h2>${lesson.title}</h2>
        <p class="card-summary">${lesson.summary}</p>
        <div class="card-preview">
          <div class="preview-bad">❌ ${lesson.previewBad}</div>
          <div class="preview-good">✅ ${lesson.previewGood}</div>
        </div>
        <footer>
          <button type="button" class="card-open-btn" data-lesson-id="${lesson.id}">
            Открыть урок и тест →
          </button>
          <button type="button" class="card-quick-copy" data-copy-id="${lesson.id}" aria-label="Копировать урок ${formatCode(lesson)} как пост">
            📋 Пост
          </button>
        </footer>
      `;

      const openBtn = article.querySelector(".card-open-btn");
      openBtn.addEventListener("click", () => openLesson(lesson.id));

      const copyBtn = article.querySelector(".card-quick-copy");
      copyBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        copyLessonPost(lesson);
      });

      lessonsGrid.appendChild(article);
    });
  }

  function renderSimulators() {
    simulatorsGrid.innerHTML = "";
    SIMULATORS.forEach((sim) => {
      const card = document.createElement("article");
      card.className = "sim-card";
      card.innerHTML = `
        <span class="sim-tag">${sim.tag}</span>
        <h3>${sim.title}</h3>
        <p>${sim.desc}</p>
        <div class="sim-links">
          <a class="sim-link-primary" href="${sim.primaryUrl}" target="_blank" rel="noopener noreferrer">${sim.primaryLabel}</a>
          ${sim.keyUrl ? `<a class="sim-link-secondary" href="${sim.keyUrl}" target="_blank" rel="noopener noreferrer">PDF Ключ ↗</a>` : ""}
        </div>
      `;
      simulatorsGrid.appendChild(card);
    });
  }

  function updateMasterButton(lessonId) {
    const isDone = state.masteredIds.has(lessonId);
    toggleMasterBtn.classList.toggle("is-active", isDone);
    toggleMasterBtn.textContent = isDone ? "✓ Изучено (нажать для отмены)" : "✓ Отметить как изученный";
  }

  function renderQuiz(lesson) {
    quizQuestion.textContent = lesson.quiz.question;
    quizOptions.innerHTML = "";
    quizFeedback.hidden = true;
    quizFeedback.className = "quiz-feedback";

    lesson.quiz.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = `${String.fromCharCode(65 + idx)}. ${optText}`;
      btn.addEventListener("click", () => {
        const allBtns = quizOptions.querySelectorAll(".quiz-opt");
        allBtns.forEach((b, i) => {
          b.disabled = true;
          if (i === lesson.quiz.correct) {
            b.classList.add("is-correct");
          } else if (i === idx && idx !== lesson.quiz.correct) {
            b.classList.add("is-wrong");
          }
        });

        const isCorrect = idx === lesson.quiz.correct;
        quizFeedback.textContent = (isCorrect ? "✅ Верно! " : "❌ Почти! ") + lesson.quiz.explanation;
        quizFeedback.classList.add(isCorrect ? "is-good" : "is-bad");
        quizFeedback.hidden = false;
      });
      quizOptions.appendChild(btn);
    });
  }

  function openLesson(lessonId) {
    const lesson = ALL_LESSONS.find((l) => String(l.id) === String(lessonId));
    if (!lesson) return;

    state.currentLessonId = lesson.id;
    const cat = CAT_MAP[lesson.category] || { label: lesson.category, badgeClass: "cat-psych" };

    dialogNum.textContent = formatCode(lesson);
    dialogCategory.textContent = cat.label;
    dialogCategory.className = `cat-badge ${cat.badgeClass}`;
    dialogImpact.textContent = lesson.impact;
    dialogTitle.textContent = lesson.title;
    dialogSubtitle.textContent = lesson.summary;

    const isArticle = lesson.category === "articles";
    const isBase = lesson.category === "base";
    document.querySelector("#boxTrap h2").textContent = isBase
      ? "📌 В чём чаще всего путаются новички"
      : isArticle
      ? "⚠️ Почему на этой теме легко потерять баллы"
      : "❌ Где почти все теряют баллы";
    document.querySelector("#boxFix h2").textContent = isBase
      ? "🧭 Базовая схема простыми словами"
      : isArticle
      ? "📰 Короткий текст на Band 9 (прочитай вслух 1 раз!)"
      : "✅ Точный фикс (как делать правильно)";
    dialogModelHeading.textContent = lesson.modelHeading || "🔥 Живой пример — бери и используй";

    dialogTrap.innerHTML = lesson.trapHtml;
    dialogFix.innerHTML = lesson.fixHtml;
    dialogModel.innerHTML = lesson.modelHtml;

    renderQuiz(lesson);
    updateMasterButton(lesson.id);

    if (dialogPracticeLink && dialogPracticeDesc) {
      const pLink =
        SECTION_PRACTICE_LINKS[String(lesson.id)] ||
        SECTION_PRACTICE_LINKS[lesson.category] ||
        SECTION_PRACTICE_LINKS.B1;
      dialogPracticeDesc.textContent = pLink.desc;
      dialogPracticeLink.textContent = pLink.label;
      dialogPracticeLink.href = pLink.url;
    }

    const idx = ALL_LESSONS.findIndex((l) => String(l.id) === String(lesson.id));
    prevLessonBtn.disabled = idx <= 0;
    nextLessonBtn.disabled = idx >= ALL_LESSONS.length - 1;

    dialogBody.scrollTop = 0;

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  // Close handler + returnValue reset (modern-web-guidance)
  dialogCloseBtn.addEventListener("click", () => {
    dialog.close("close-button");
  });

  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
  });

  // Safari fallback for closedby="any" light dismiss (modern-web-guidance)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    let pointerDownOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      if (e.target !== dialog) {
        pointerDownOutside = false;
        return;
      }
      const rect = dialog.getBoundingClientRect();
      pointerDownOutside =
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom;
    });
    dialog.addEventListener("pointerup", (e) => {
      if (!pointerDownOutside || e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const outside =
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom;
      pointerDownOutside = false;
      if (outside) dialog.close("backdrop");
    });
  }

  // Package Switcher
  if (packSwitcher) {
    packSwitcher.querySelectorAll(".pack-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePack = btn.dataset.pack;
        state.activeCategory = "all";
        updatePackSwitcherUI();
        renderCategoryTabs();
        renderLessons();
      });
    });
  }

  // Modal footer buttons
  toggleMasterBtn.addEventListener("click", () => {
    if (state.currentLessonId == null) return;
    const lesson = ALL_LESSONS.find((l) => String(l.id) === String(state.currentLessonId));
    if (state.masteredIds.has(state.currentLessonId)) {
      state.masteredIds.delete(state.currentLessonId);
      showToast("Отметка снята");
    } else {
      state.masteredIds.add(state.currentLessonId);
      showToast(`✅ Урок ${lesson ? formatCode(lesson) : ""} отмечен как изученный!`);
    }
    saveMastered();
    updateMasterButton(state.currentLessonId);
    updateProgressUI();
    renderLessons();
  });

  copyPostBtn.addEventListener("click", () => {
    const lesson = ALL_LESSONS.find((l) => String(l.id) === String(state.currentLessonId));
    if (lesson) copyLessonPost(lesson);
  });

  prevLessonBtn.addEventListener("click", () => {
    const idx = ALL_LESSONS.findIndex((l) => String(l.id) === String(state.currentLessonId));
    if (idx > 0) openLesson(ALL_LESSONS[idx - 1].id);
  });

  nextLessonBtn.addEventListener("click", () => {
    const idx = ALL_LESSONS.findIndex((l) => String(l.id) === String(state.currentLessonId));
    if (idx >= 0 && idx < ALL_LESSONS.length - 1) openLesson(ALL_LESSONS[idx + 1].id);
  });

  // Search & Controls
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLessons();
  });

  unmasteredToggle.addEventListener("click", () => {
    state.onlyUnmastered = !state.onlyUnmastered;
    unmasteredToggle.setAttribute("aria-pressed", String(state.onlyUnmastered));
    renderLessons();
  });

  resetProgressBtn.addEventListener("click", () => {
    if (state.masteredIds.size === 0) {
      showToast("Прогресс пока пустой");
      return;
    }
    state.masteredIds.clear();
    saveMastered();
    updateProgressUI();
    renderLessons();
    showToast("Прогресс сброшен");
  });

  clearFiltersBtn.addEventListener("click", () => {
    state.activePack = "all";
    state.activeCategory = "all";
    state.searchQuery = "";
    state.onlyUnmastered = false;
    searchInput.value = "";
    unmasteredToggle.setAttribute("aria-pressed", "false");
    updatePackSwitcherUI();
    renderCategoryTabs();
    renderLessons();
  });

  if (startBaseBtn) {
    startBaseBtn.addEventListener("click", () => {
      state.activePack = "base";
      state.activeCategory = "all";
      updatePackSwitcherUI();
      renderCategoryTabs();
      renderLessons();
      openLesson("B1");
    });
  }

  if (startBoostBtn) {
    startBoostBtn.addEventListener("click", () => {
      state.activePack = "boost";
      state.activeCategory = "all";
      updatePackSwitcherUI();
      renderCategoryTabs();
      renderLessons();
      packSwitcher.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  randomDrillBtn.addEventListener("click", () => {
    const packPool = getPackLessons();
    const pool = packPool.filter((l) => !state.masteredIds.has(l.id));
    const source = pool.length ? pool : packPool;
    const pick = source[Math.floor(Math.random() * source.length)];
    if (pick) openLesson(pick.id);
  });

  // Initial render
  updateProgressUI();
  updatePackSwitcherUI();
  renderCategoryTabs();
  renderLessons();
  renderSimulators();
})();
