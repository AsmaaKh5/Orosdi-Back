(function () {
  "use strict";

  const config = window.QUIZ_CONFIG;
  if (!config) {
    console.error("QUIZ_CONFIG missing. Check js/config.js");
    return;
  }

  const FAMILY_KEYS = ["woody", "amber", "fresh", "floral"];

  const state = {
    currentQuestion: 0,
    selectedOptionIndex: null,
    answers: [],
    scores: emptyScores(),
    advancing: false,
  };

  const els = {
    welcome: document.getElementById("screen-welcome"),
    quiz: document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result"),
    brandName: document.getElementById("brand-name"),
    brandTagline: document.getElementById("brand-tagline"),
    brandLogoWelcome: document.getElementById("brand-logo-welcome"),
    btnStart: document.getElementById("btn-start"),
    btnRestart: document.getElementById("btn-restart"),
    btnStore: document.getElementById("btn-store"),
    btnWhatsappExpert: document.getElementById("btn-whatsapp-expert"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    stepCounter: document.getElementById("step-counter"),
    progressSegments: document.getElementById("progress-segments"),
    questionKicker: document.getElementById("question-kicker"),
    questionTitle: document.getElementById("question-title"),
    questionSubtitle: document.getElementById("question-subtitle"),
    options: document.getElementById("options"),
    resultFamily: document.getElementById("result-family"),
    resultDescription: document.getElementById("result-description"),
    matchBadge: document.getElementById("match-badge"),
    scoreBars: document.getElementById("score-bars"),
    perfumeList: document.getElementById("perfume-list"),
  };

  function emptyScores() {
    return { woody: 0, amber: 0, fresh: 0, floral: 0 };
  }

  function initBrand() {
    const { brand } = config;
    document.title = `${brand.name} | خلّينا نلاقي عطرك`;
    if (els.brandName) els.brandName.textContent = brand.name;
    if (els.brandTagline) els.brandTagline.textContent = brand.tagline;
    if (els.brandLogoWelcome && brand.logoUrl) {
      els.brandLogoWelcome.src = brand.logoUrl;
    }
    document.querySelectorAll(".brand-logo").forEach((img) => {
      if (brand.logoUrl) img.src = brand.logoUrl;
    });
    els.btnStore.href = brand.storeUrl;
  }

  function initMetaPixel() {
    const pixelId = (config.metaPixelId || "").trim();
    if (!pixelId) return;

    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }

  function trackEvent(eventName, params) {
    if (typeof window.fbq === "function") {
      window.fbq("track", eventName, params || {});
    }
  }

  function showScreen(name) {
    const map = {
      welcome: els.welcome,
      quiz: els.quiz,
      result: els.result,
    };

    Object.values(map).forEach((screen) => {
      screen.hidden = true;
      screen.classList.remove("screen-active");
    });

    const active = map[name];
    active.hidden = false;
    void active.offsetWidth;
    active.classList.add("screen-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetQuiz() {
    state.currentQuestion = 0;
    state.selectedOptionIndex = null;
    state.answers = [];
    state.scores = emptyScores();
    state.advancing = false;
  }

  function startQuiz() {
    resetQuiz();
    trackEvent("StartQuiz");
    showScreen("quiz");
    renderQuestion();
  }

  function recomputeScores() {
    const scores = emptyScores();
    state.answers.forEach((answer) => {
      if (!answer) return;
      Object.entries(answer.scores || {}).forEach(([family, points]) => {
        scores[family] = (scores[family] || 0) + points;
      });
    });
    state.scores = scores;
  }

  function renderProgress() {
    const total = config.questions.length;
    const current = state.currentQuestion + 1;
    els.stepCounter.textContent = `${current} / ${total}`;
    els.progressSegments.setAttribute("aria-valuenow", String(current));
    els.progressSegments.setAttribute("aria-valuemax", String(total));
    els.progressSegments.innerHTML = "";

    for (let i = 0; i < total; i += 1) {
      const segment = document.createElement("div");
      segment.className = "progress-segment";
      if (i <= state.currentQuestion) segment.classList.add("is-active");
      els.progressSegments.appendChild(segment);
    }
  }

  function renderQuestion() {
    const total = config.questions.length;
    const index = state.currentQuestion;
    const question = config.questions[index];
    const saved = state.answers[index];
    state.selectedOptionIndex =
      saved && typeof saved.optionIndex === "number" ? saved.optionIndex : null;

    els.questionKicker.textContent =
      config.ui.questionKicker || "خلّينا نلاقي عطرك";
    els.questionTitle.textContent = question.text;
    els.questionSubtitle.textContent =
      question.subtitle || config.ui.defaultQuestionSubtitle || "";

    els.options.innerHTML = "";
    question.options.forEach((option, optionIndex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      if (state.selectedOptionIndex === optionIndex) {
        btn.classList.add("is-selected");
        btn.setAttribute("aria-pressed", "true");
      } else {
        btn.setAttribute("aria-pressed", "false");
      }

      btn.innerHTML = `
        <div class="option-main">
          <span class="material-symbols-outlined option-icon" aria-hidden="true">${
            option.icon || "spa"
          }</span>
          <div class="option-copy">
            <span class="option-label"></span>
            <span class="option-hint"></span>
          </div>
        </div>
        <span class="material-symbols-outlined option-radio" aria-hidden="true">${
          state.selectedOptionIndex === optionIndex
            ? "check_circle"
            : "radio_button_unchecked"
        }</span>
      `;
      btn.querySelector(".option-label").textContent = option.label;
      btn.querySelector(".option-hint").textContent = option.hint || "";
      btn.addEventListener("click", () => selectOption(optionIndex));
      els.options.appendChild(btn);
    });

    els.btnPrev.disabled = index === 0;
    els.btnNext.disabled = state.selectedOptionIndex === null;
    els.btnNext.innerHTML =
      index === total - 1
        ? `عرض النتيجة <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>`
        : `السؤال التالي <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>`;

    renderProgress();
  }

  function selectOption(optionIndex) {
    if (state.advancing) return;

    state.selectedOptionIndex = optionIndex;
    const question = config.questions[state.currentQuestion];
    const option = question.options[optionIndex];
    state.answers[state.currentQuestion] = {
      optionIndex,
      scores: option.scores || {},
      label: option.label,
    };
    recomputeScores();
    renderQuestion();

    state.advancing = true;
    els.btnNext.disabled = true;
    els.btnPrev.disabled = true;

    window.setTimeout(() => {
      if (state.currentQuestion < config.questions.length - 1) {
        state.currentQuestion += 1;
        state.advancing = false;
        renderQuestion();
        return;
      }
      state.advancing = false;
      showResult();
    }, 280);
  }

  function goNext() {
    if (state.advancing || state.selectedOptionIndex === null) return;
    if (state.currentQuestion < config.questions.length - 1) {
      state.currentQuestion += 1;
      renderQuestion();
      return;
    }
    showResult();
  }

  function goPrev() {
    if (state.advancing || state.currentQuestion === 0) return;
    state.currentQuestion -= 1;
    renderQuestion();
  }

  function toPercent(value, total) {
    if (!total) return 0;
    return Math.round((value / total) * 100);
  }

  function softMatch(percent) {
    return Math.min(96, Math.max(72, Math.round(percent + 18)));
  }

  function resolveFamilyDisplay(sortedEntries) {
    const [topId, topPoints] = sortedEntries[0];
    const second = sortedEntries[1];
    if (
      second &&
      topPoints > 0 &&
      second[1] / topPoints >= 0.75 &&
      ((topId === "woody" && second[0] === "amber") ||
        (topId === "amber" && second[0] === "woody"))
    ) {
      return config.families["woody-amber"] || config.families[topId];
    }
    return config.families[topId];
  }

  function computeResult() {
    const entries = FAMILY_KEYS.map((key) => [key, state.scores[key] || 0]);
    const totalPoints = entries.reduce((sum, [, value]) => sum + value, 0) || 1;
    const sorted = [...entries].sort((a, b) => b[1] - a[1]);
    const family = resolveFamilyDisplay(sorted);
    const rawTop = toPercent(sorted[0][1], totalPoints);
    const matchPercent = softMatch(rawTop);

    const breakdown = sorted.slice(0, 3).map(([id, points], index) => {
      const meta = config.familyBars[id] || {
        label: config.families[id].name,
        tone: index === 0 ? "primary" : index === 1 ? "secondary" : "tertiary",
      };
      const raw = toPercent(points, totalPoints);
      const percent =
        index === 0
          ? matchPercent
          : Math.max(12, Math.min(matchPercent - 6, Math.round(raw * 0.95)));
      return {
        id,
        label: meta.label,
        tone: meta.tone,
        percent,
      };
    });

    const winnerId = sorted[0][0];
    let perfumes = config.perfumes.filter((p) => p.family === winnerId).slice(0, 3);
    if (perfumes.length < 3) {
      const extra = config.perfumes
        .filter((p) => p.family !== winnerId)
        .slice(0, 3 - perfumes.length);
      perfumes = perfumes.concat(extra);
    }

    return { family, matchPercent, breakdown, perfumes, winnerId };
  }

  function buildWhatsAppUrl(message) {
    const number = config.brand.whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function perfumeWhatsAppMessage(perfumeName) {
    const template =
      config.brand.whatsappMessageTemplate ||
      "السلام عليكم أورزدي باك، أريد أطلب عطر {name}";
    return template.replace("{name}", perfumeName);
  }

  function renderScoreBars(breakdown) {
    els.scoreBars.innerHTML = "";
    breakdown.forEach((row) => {
      const item = document.createElement("div");
      item.className = "score-row";
      item.innerHTML = `
        <div class="score-row-meta">
          <span></span>
          <span class="score-row-value is-${row.tone}"></span>
        </div>
        <div class="score-track">
          <div class="score-fill is-${row.tone}"></div>
        </div>
      `;
      item.querySelector(".score-row-meta span").textContent = row.label;
      item.querySelector(".score-row-value").textContent = `${row.percent}%`;
      const fill = item.querySelector(".score-fill");
      els.scoreBars.appendChild(item);
      requestAnimationFrame(() => {
        fill.style.width = `${row.percent}%`;
      });
    });
  }

  function renderPerfumes(perfumes, matchPercent) {
    els.perfumeList.innerHTML = "";

    perfumes.forEach((perfume, index) => {
      const card = document.createElement("article");
      card.className = "perfume-card" + (index === 0 ? " is-top" : "");

      const top = document.createElement("div");
      top.className = "perfume-top";

      const img = document.createElement("img");
      img.className = "perfume-image";
      img.src = perfume.image;
      img.alt = `عطر ${perfume.name} من أورزدي باك`;
      img.loading = "lazy";
      img.onerror = () => {
        img.src =
          "data:image/svg+xml," +
          encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect fill="#EDEEEF" width="100%" height="100%"/><text x="50%" y="50%" fill="#78591C" font-family="Arial" font-size="14" text-anchor="middle" dominant-baseline="middle">عطر</text></svg>`
          );
      };

      const copy = document.createElement("div");
      copy.className = "perfume-copy";

      if (index === 0) {
        const rank = document.createElement("span");
        rank.className = "perfume-rank";
        rank.textContent = `أقرب خيار لك • ${matchPercent}%`;
        copy.appendChild(rank);
      }

      const name = document.createElement("h3");
      name.className = "perfume-name";
      name.textContent = perfume.name;

      const desc = document.createElement("p");
      desc.className = "perfume-desc";
      desc.textContent = perfume.shortDescription;

      copy.append(name, desc);
      top.append(img, copy);

      const actions = document.createElement("div");
      actions.className = "perfume-actions";

      const shop = document.createElement("a");
      shop.className = "btn btn-outline";
      shop.href = perfume.productUrl || config.brand.storeUrl;
      shop.target = "_blank";
      shop.rel = "noopener noreferrer";
      shop.innerHTML =
        '<span class="material-symbols-outlined" aria-hidden="true">storefront</span> شوف بالمتجر';
      shop.addEventListener("click", () => {
        trackEvent("ViewContent", { content_name: perfume.name });
      });

      const wa = document.createElement("a");
      wa.className = "btn btn-whatsapp";
      wa.href = buildWhatsAppUrl(perfumeWhatsAppMessage(perfume.name));
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.innerHTML =
        '<span class="material-symbols-outlined" aria-hidden="true">chat</span> اطلب واتساب';
      wa.addEventListener("click", () => {
        trackEvent("Contact", { content_name: perfume.name, method: "whatsapp" });
      });

      actions.append(shop, wa);
      card.append(top, actions);
      els.perfumeList.appendChild(card);
    });
  }

  function showResult() {
    const { family, matchPercent, breakdown, perfumes, winnerId } = computeResult();

    els.resultFamily.textContent = family.name;
    els.resultDescription.textContent = family.description;
    els.matchBadge.textContent = `${matchPercent}% تطابق`;
    renderScoreBars(breakdown);
    renderPerfumes(perfumes, matchPercent);

    const expertTemplate =
      config.brand.expertWhatsappMessage ||
      "السلام عليكم أورزدي باك، طلعت نتيجتي {family} وأحب أستشيركم";
    els.btnWhatsappExpert.href = buildWhatsAppUrl(
      expertTemplate.replace("{family}", family.name)
    );

    showScreen("result");

    trackEvent("CompleteQuiz", {
      scent_family: winnerId,
      match_percent: matchPercent,
    });
    trackEvent("Lead", { content_name: family.name });
  }

  function bindEvents() {
    els.btnStart.addEventListener("click", startQuiz);
    els.btnPrev.addEventListener("click", goPrev);
    els.btnNext.addEventListener("click", goNext);
    els.btnRestart.addEventListener("click", () => {
      resetQuiz();
      showScreen("welcome");
    });
    els.btnStore.addEventListener("click", () => {
      trackEvent("InitiateCheckout", { content_name: "store_cta" });
    });
    els.btnWhatsappExpert.addEventListener("click", () => {
      trackEvent("Contact", { content_name: "expert_whatsapp", method: "whatsapp" });
    });
  }

  function init() {
    initBrand();
    initMetaPixel();
    bindEvents();
    showScreen("welcome");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
