/* ============================================================
   Noel List — interakce
   Závisí na data.js (GIFTS, QUIZ, TRAITS, BUDGET_LABELS)
   ============================================================ */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);

  const answers = [];
  let currentQuestion = 0;
  let activeCategory = "All";
  let results = null;

  /* ---------- Sníh ---------- */

  function makeSnow() {
    if (reducedMotion) return;
    const layer = $("snow");
    const symbols = ["❄", "✦", "❅"];
    const flakes = 34;
    let html = "";

    for (let i = 0; i < flakes; i += 1) {
      const left = Math.random() * 100;
      const size = 10 + Math.random() * 16;
      const duration = 9 + Math.random() * 13;
      const delay = -Math.random() * 18;
      const symbol = symbols[i % symbols.length];
      html += `<span class="snowflake" style="left:${left.toFixed(1)}%;font-size:${size.toFixed(0)}px;animation-duration:${duration.toFixed(1)}s;animation-delay:${delay.toFixed(1)}s">${symbol}</span>`;
    }

    layer.innerHTML = html;
  }

  /* ---------- Odpočet do Vánoc ---------- */

  function initCountdown() {
    const ids = ["count-days", "count-hours", "count-mins", "count-secs"];

    function tick() {
      const now = new Date();
      let year = now.getFullYear();
      let target = new Date(year, 11, 25, 0, 0, 0);

      if (now > target) {
        year += 1;
        target = new Date(year, 11, 25, 0, 0, 0);
      }

      const diff = Math.max(0, target - now);
      const values = [
        Math.floor(diff / 86400000),
        Math.floor((diff / 3600000) % 24),
        Math.floor((diff / 60000) % 60),
        Math.floor((diff / 1000) % 60),
      ];

      values.forEach((value, index) => {
        $(ids[index]).textContent = String(value).padStart(2, "0");
      });
      $("hero-year").textContent = String(year);
    }

    tick();
    window.setInterval(tick, 1000);
  }

  /* ---------- Seznam přání ---------- */

  function heartRow(priority) {
    return "♥".repeat(priority) + "♡".repeat(5 - priority);
  }

  // Fotku řešíme jako vrstvu nad emoji — když se nenačte, zůstane emoji.
  function photoHtml(gift, className) {
    if (!gift.image) return "";
    return `<img class="${className}" src="${esc(gift.image)}" alt="Fotka: ${esc(gift.name)}" loading="lazy" decoding="async" onerror="this.remove()" />`;
  }

  function renderWishlist() {
    const sorted = GIFTS.map((gift, index) => ({ ...gift, order: index })).sort(
      (a, b) => b.priority - a.priority || a.order - b.order
    );

    const categories = ["All", ...new Set(GIFTS.map((gift) => gift.category))];
    $("filters").innerHTML = categories
      .map(
        (category) =>
          `<button class="filter-chip" type="button" data-category="${esc(category)}" aria-pressed="${category === activeCategory}">${category === "All" ? "Vše" : esc(category)}</button>`
      )
      .join("");

    $("gift-count").textContent = String(GIFTS.length);

    function paint() {
      const list =
        activeCategory === "All"
          ? sorted
          : sorted.filter((gift) => gift.category === activeCategory);

      $("gift-grid").innerHTML = list
        .map((gift, index) => {
          const badge =
            activeCategory === "All" && index === 0
              ? '<span class="gift-badge">Nejvíc žádané</span>'
              : gift.priority >= 4
                ? '<span class="gift-badge loved">Top favorit</span>'
                : "";

          return `
            <article class="gift-card ${activeCategory === "All" && index === 0 ? "is-top" : ""}" style="animation-delay:${Math.min(index * 45, 400)}ms">
              ${badge}
              <div class="gift-photo">
                <span class="gift-photo-fallback" aria-hidden="true">${esc(gift.emoji)}</span>
                ${photoHtml(gift, "gift-photo-img")}
              </div>
              <p class="gift-category">${esc(gift.category)}</p>
              <h3 class="gift-name">${esc(gift.name)}</h3>
              <p class="gift-note">${esc(gift.note)}</p>
              <div class="gift-benefit"><span aria-hidden="true">💡</span><span><strong>K čemu mi to bude:</strong> ${esc(gift.benefit)}</span></div>
              <div class="gift-why"><span aria-hidden="true">❤️</span><span><strong>Proč to chci:</strong> ${esc(gift.why)}</span></div>
              <div class="gift-card-foot">
                <span class="gift-price">${esc(gift.price)}</span>
                <a class="gift-link" href="${esc(gift.url)}" target="_blank" rel="noopener noreferrer" aria-label="Koupit ${esc(gift.name)} (otevírá se v novém panelu)">Koupit →</a>
              </div>
              <div class="hearts" aria-label="${gift.priority} z 5 srdíček">${heartRow(gift.priority)}</div>
            </article>`;
        })
        .join("");
    }

    $("filters").addEventListener("click", (event) => {
      const chip = event.target.closest(".filter-chip");
      if (!chip) return;
      activeCategory = chip.dataset.category;
      $("filters")
        .querySelectorAll(".filter-chip")
        .forEach((button) =>
          button.setAttribute("aria-pressed", String(button === chip))
        );
      paint();
    });

    paint();
  }

  /* ---------- Kvíz ---------- */

  function renderQuiz() {
    $("quiz-count").textContent = String(QUIZ.length);
    $("quiz-progress").innerHTML = QUIZ.map(
      () => '<div class="progress-segment"><span></span></div>'
    ).join("");

    paintQuestion();

    $("answers").addEventListener("click", (event) => {
      const button = event.target.closest(".answer");
      if (!button) return;
      const choice = Number(button.dataset.choice);
      answers[currentQuestion] = choice;

      $("answers")
        .querySelectorAll(".answer")
        .forEach((option) =>
          option.classList.toggle("selected", option === button)
        );
      paintProgress();

      window.setTimeout(() => {
        if (currentQuestion < QUIZ.length - 1) {
          currentQuestion += 1;
          paintQuestion();
        } else {
          finishQuiz();
        }
      }, reducedMotion ? 0 : 240);
    });

    $("back-btn").addEventListener("click", () => {
      if (currentQuestion === 0) return;
      currentQuestion -= 1;
      answers.length = Math.min(answers.length, currentQuestion + 1);
      paintQuestion();
    });

    $("retake-btn").addEventListener("click", () => {
      answers.length = 0;
      currentQuestion = 0;
      results = null;
      $("results").hidden = true;
      $("results-empty").hidden = false;
      $("share-btn").hidden = true;
      $("results-sub").textContent =
        "Spusť kvíz výše a uvidíš svůj osobní žebříček. 🎁";
      paintQuestion();
      document.getElementById("quiz").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });

    $("share-btn").addEventListener("click", shareResult);
  }

  function paintProgress() {
    $("quiz-progress")
      .querySelectorAll(".progress-segment")
      .forEach((segment, index) => {
        segment.classList.toggle("done", index < currentQuestion);
        segment.querySelector("span").style.width =
          index < currentQuestion || answers[index] !== undefined ? "100%" : "0%";
      });
  }

  function paintQuestion() {
    const question = QUIZ[currentQuestion];
    $("quiz-status").textContent = `Otázka ${currentQuestion + 1} z ${QUIZ.length}`;
    $("question").textContent = question.question;
    $("question-hint").textContent = question.hint;
    $("back-btn").hidden = currentQuestion === 0;
    $("quiz-footer-note").textContent =
      currentQuestion === QUIZ.length - 1
        ? "Poslední otázka — hned uvidíš výsledek!"
        : "Vyber, co sedí nejvíc";

    $("answers").innerHTML = question.options
      .map(
        (option, index) => `
          <button class="answer ${answers[currentQuestion] === index ? "selected" : ""}${option.absurd ? " is-absurd" : ""}" type="button" data-choice="${index}">
            <span class="answer-emoji" aria-hidden="true">${esc(option.emoji)}</span>
            <span class="answer-label">${esc(option.label)}</span>
            ${option.absurd ? '<span class="answer-tag">absurdní</span>' : ""}
          </button>`
      )
      .join("");

    paintProgress();
  }

  /* ---------- Vyhodnocení ---------- */

  function formatList(items) {
    if (items.length <= 1) return items[0] || "";
    if (items.length === 2) return `${items[0]} a ${items[1]}`;
    return `${items.slice(0, -1).join(", ")} a ${items[items.length - 1]}`;
  }

  function scoreQuiz() {
    const traitTotals = Object.fromEntries(
      Object.keys(TRAITS).map((trait) => [trait, 0])
    );
    const categoryTotals = Object.fromEntries(
      Object.keys(CATEGORY_META).map((category) => [category, 0])
    );
    const giverTotals = Object.fromEntries(
      Object.keys(GIVERS).map((giver) => [giver, 0])
    );

    QUIZ.forEach((question, index) => {
      const choice = question.options[answers[index]];
      if (!choice) return;

      if (choice.traits) {
        Object.entries(choice.traits).forEach(([trait, value]) => {
          traitTotals[trait] += value;
        });
      }

      if (choice.categories) {
        Object.entries(choice.categories).forEach(([category, value]) => {
          categoryTotals[category] += value;
        });
      }

      if (choice.giver) {
        giverTotals[choice.giver] += 1;
      }
    });

    const giver =
      Object.entries(giverTotals).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      "snowman";

    const categoryRanking = Object.entries(categoryTotals)
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1]);
    const topCategory = categoryRanking[0]?.[0] || null;
    const topCategories = new Set(
      categoryRanking.slice(0, 2).map(([category]) => category)
    );

    const budgetQuestion = QUIZ[QUIZ.length - 1];
    const budget =
      budgetQuestion.options[answers[QUIZ.length - 1]]?.budget || "any";
    const budgetIndex = { low: 0, mid: 1, high: 2 };
    const strongest = Math.max(1, ...Object.values(traitTotals));

    const ranked = GIFTS.map((gift) => {
      let traitScore = 0;
      const contributions = Object.entries(gift.traits)
        .map(([trait, value]) => {
          const contribution = value * (traitTotals[trait] / strongest);
          traitScore += contribution;
          return { trait, contribution };
        })
        .filter((item) => item.contribution > 0.05)
        .sort((a, b) => b.contribution - a.contribution);

      // Průměr, ne součet: přesný zásah poráží dárek s pěti slabými shodami.
      const traitTotal = Object.values(gift.traits).reduce(
        (sum, value) => sum + value,
        0
      );
      const fit = traitTotal > 0 ? traitScore / traitTotal : 0;
      const priorityNudge = (gift.priority - 3) * 0.04;

      const categoryNudge = !topCategory
        ? 0
        : gift.category === topCategory
          ? 0.4
          : topCategories.has(gift.category)
            ? 0.12
            : 0;

      let budgetNudge = 0;
      if (budget !== "any") {
        const distance = Math.abs(budgetIndex[gift.band] - budgetIndex[budget]);
        budgetNudge = distance === 0 ? 0.12 : distance === 1 ? 0 : -0.16;
      }

      const score = fit + priorityNudge + categoryNudge + budgetNudge;
      const pct = Math.max(5, Math.min(99, Math.round(score * 100)));

      return {
        ...gift,
        score,
        pct,
        budget,
        reasons: contributions.slice(0, 2).map((item) => TRAITS[item.trait]),
      };
    }).sort((a, b) => b.score - a.score);

    // Téma je hlavní, rozpočet druhý. Až pak rozhoduje osobní shoda.
    const inTheme = ranked.filter(
      (gift) => !topCategory || gift.category === topCategory
    );
    const inThemeAndBudget = inTheme.filter(
      (gift) => budget === "any" || gift.band === budget
    );
    const winner = inThemeAndBudget[0] || inTheme[0] || ranked[0];

    const sameTheme = ranked.filter(
      (gift) => gift.id !== winner.id && (!topCategory || gift.category === topCategory)
    );
    const rest = ranked.filter(
      (gift) => gift.id !== winner.id && (!topCategory || gift.category !== topCategory)
    );
    const shortlist = [...sameTheme, ...rest].slice(0, 5);

    return {
      winner,
      shortlist,
      ranked,
      giver,
      giverMeta: GIVERS[giver] || GIVERS.snowman,
      category: topCategory,
      categoryMeta: topCategory ? CATEGORY_META[topCategory] : null,
      budget,
      exactBudget: budget === "any" || winner.band === budget,
    };
  }

  function finishQuiz() {
    results = scoreQuiz();
    renderResults();
    $("results-empty").hidden = true;
    $("results").hidden = false;
    $("share-btn").hidden = false;

    if (!reducedMotion) {
      celebrate();
    }

    window.setTimeout(() => {
      $("matches").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }, reducedMotion ? 0 : 350);
  }

  /* ---------- Výsledky ---------- */

  function renderResults() {
    const { winner, shortlist, giverMeta, categoryMeta, budget, exactBudget } =
      results;

    const reason =
      winner.reasons.length === 2
        ? `Líbí se ti ${formatList(winner.reasons)} a přesně tohle umí tenhle dárek nejlíp.`
        : winner.reasons.length === 1
          ? `Líbí se ti ${winner.reasons[0]} a tenhle dárek to splní úplně přesně.`
          : "Univerzální hit z tvého seznamu, který se hodí vždycky.";

    const themeLine = categoryMeta
      ? `Téma, které ti sedí nejvíc, je ${categoryMeta.label.toLowerCase()}. ${categoryMeta.blurb}`
      : "Tentokrát bez jasného tématu — vybíráme podle osobní shody a rozpočtu.";
    const budgetLine = `Rozpočet ${BUDGET_LABELS[budget]}.`;
    const budgetHint = exactBudget
      ? ""
      : " V téhle ceně nic není, tak je to nejbližší rozumná volba.";

    $("giver-card").innerHTML = `
      <div class="giver-portrait">
        <span class="giver-fallback" aria-hidden="true">${esc(giverMeta.emoji)}</span>
        <img class="giver-img" src="${esc(giverMeta.image)}" alt="Ilustrace: ${esc(giverMeta.name)}" loading="lazy" decoding="async" onerror="this.remove()" />
      </div>
      <div class="giver-copy">
        <p class="match-label">🎁 Tvůj dárkový typ</p>
        <h3 class="giver-name">${esc(giverMeta.name)}</h3>
        <p class="giver-tagline">${esc(giverMeta.tagline)}</p>
        <p class="giver-blurb">${esc(giverMeta.blurb)}</p>
        <div class="giver-chips">
          ${categoryMeta ? `<span class="giver-chip"><span aria-hidden="true">${esc(categoryMeta.emoji)}</span> ${esc(categoryMeta.label)}</span>` : ""}
          <span class="giver-chip"><span aria-hidden="true">💰</span> ${esc(BUDGET_LABELS[budget])}</span>
        </div>
      </div>`;

    $("top-match").innerHTML = `
      <div class="match-ring" style="--pct:${winner.pct}" role="img" aria-label="${winner.pct} procent shoda">
        <div class="match-ring-inner">
          <span class="match-fallback" aria-hidden="true">${esc(winner.emoji)}</span>
          ${photoHtml(winner, "match-photo")}
          <span class="match-score">${winner.pct}%</span>
        </div>
      </div>
      <div class="match-copy">
        <p class="match-label">🎄 Tvé číslo jedna${categoryMeta ? ` · ${esc(categoryMeta.label)}` : ""}</p>
        <h3 class="match-name">${esc(winner.name)}</h3>
        <p class="match-why">${esc(reason)}</p>
        <div class="match-benefit"><span aria-hidden="true">✨</span>${esc(winner.benefit)}</div>
        <p class="match-personal"><strong>Proč to chci:</strong> „${esc(winner.why)}“</p>
        <a class="btn btn-primary" href="${esc(winner.url)}" target="_blank" rel="noopener noreferrer">Koupit dárek →</a>
      </div>`;

    $("shortlist").innerHTML = shortlist
      .map((gift, index) => {
        const why =
          gift.reasons.length > 0
            ? `Pro tvůj zájem o ${formatList(gift.reasons)}`
            : "Univerzální výběr";

        return `
          <li class="shortlist-item">
            <span class="short-rank">${index + 2}</span>
            <span class="short-thumb">
              <span aria-hidden="true">${esc(gift.emoji)}</span>
              ${photoHtml(gift, "short-photo")}
            </span>
            <div class="short-body">
              <div class="short-top">
                <span class="short-name">${esc(gift.name)}</span>
                <span class="short-why">· ${esc(why)}</span>
              </div>
              <div class="match-bar" role="img" aria-label="${gift.pct} procent shoda"><span style="width:${gift.pct}%"></span></div>
            </div>
            <span class="short-pct">${gift.pct}%</span>
            <a class="short-link" href="${esc(gift.url)}" target="_blank" rel="noopener noreferrer" aria-label="Koupit ${esc(gift.name)} (otevírá se v novém panelu)">↗</a>
          </li>`;
      })
      .join("");

    $("results-sub").textContent = `${themeLine} ${budgetLine}${budgetHint}`;
  }

  function celebrate() {
    const layer = $("confetti");
    const colours = ["#f5c451", "#c8102e", "#1a5a3f", "#fff9ec", "#e3354d"];
    let html = "";

    for (let i = 0; i < 80; i += 1) {
      const left = Math.random() * 100;
      const delay = Math.random() * 0.7;
      const duration = 2 + Math.random() * 1.6;
      const drift = (Math.random() - 0.5) * 260;
      const rotation = 360 + Math.random() * 1080;
      const colour = colours[i % colours.length];
      html += `<span class="confetti-bit" style="left:${left.toFixed(1)}%;background:${colour};animation-delay:${delay.toFixed(2)}s;--dur:${duration.toFixed(2)}s;--drift:${drift.toFixed(0)}px;--rot:${rotation.toFixed(0)}deg"></span>`;
    }

    layer.innerHTML = html;
    window.setTimeout(() => {
      layer.innerHTML = "";
    }, 4200);
  }

  /* ---------- Sdílení ---------- */

  let toastTimer;
  function toast(message) {
    const element = $("toast");
    element.textContent = message;
    element.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      element.hidden = true;
    }, 3200);
  }

  async function shareResult() {
    if (!results || !results.winner) return;
    const winner = results.winner;
    const text = `Můj vánoční kvíz říká, že jsem ${results.giverMeta.name} a nejvíc potřebuju ${winner.name} (${winner.pct}% shoda)! 🎄✨`;

    if (navigator.share) {
      try {
        await navigator.share({ title: "Můj vánoční dárek", text, url: location.href });
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(text + " " + location.href);
      toast("Zkopírováno — teď je čas to nadhodit rodině! 🎁");
    } catch (error) {
      toast(text);
    }
  }

  /* ---------- Start ---------- */

  makeSnow();
  initCountdown();
  renderWishlist();
  renderQuiz();
})();
