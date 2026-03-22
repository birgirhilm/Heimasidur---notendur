const counterElements = document.querySelectorAll("[data-count]");
const revealElements = document.querySelectorAll(".reveal");
const contrastToggle = document.getElementById("contrast-toggle");
const timeElement = document.getElementById("reykjavik-time");
const chips = document.querySelectorAll(".chip");
const panelTitle = document.getElementById("panel-title");
const panelCopy = document.getElementById("panel-copy");

const panelContent = {
  uthlutun: {
    title: "Úthlutun: Raða forgangsmálum",
    copy:
      "Sjálfvirk röðun byggð á opnum verkum, alvarleikastigi og tiltækum teymum. Dragðu aðgerðir upp eða niður til að endurraða.",
  },
  eftirlit: {
    title: "Eftirlit: Hraðgátlisti",
    copy:
      "Settu reglur sem merkja frávik í rauntíma. Viðvörunarkerfið hækkar næmni þegar umferð eykst skyndilega yfir viðmið.",
  },
  stuðningur: {
    title: "Stuðningur: Málastjórn í einni sýn",
    copy:
      "Næsta svar birtist með tillögu að skrefum. Þjónustufulltrúar sjá sögu notanda, áhættuflokk og nýjustu atburði á sama skjá.",
  },
};

function animateCounters() {
  counterElements.forEach((element) => {
    const target = Number(element.dataset.count);
    const durationMs = 1150;
    const startedAt = performance.now();

    function step(now) {
      const progress = Math.min((now - startedAt) / durationMs, 1);
      const eased = 1 - (1 - progress) ** 3;
      element.textContent = Math.round(target * eased).toLocaleString("is-IS");

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  });
}

function observeReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.22 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setReykjavikTime() {
  const now = new Date();
  const formatted = new Intl.DateTimeFormat("is-IS", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Atlantic/Reykjavik",
  }).format(now);
  timeElement.textContent = `Reykjavík: ${formatted}`;
}

function setupThemeToggle() {
  contrastToggle.addEventListener("click", () => {
    const isHighContrast = document.body.classList.toggle("high-contrast");
    contrastToggle.setAttribute("aria-pressed", String(isHighContrast));
  });
}

function setupChips() {
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.target;
      const content = panelContent[key];

      chips.forEach((node) => {
        node.classList.remove("is-active");
        node.setAttribute("aria-selected", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");

      panelTitle.textContent = content.title;
      panelCopy.textContent = content.copy;
      document.getElementById("tool-panel").focus();
    });
  });
}

animateCounters();
observeReveals();
setReykjavikTime();
setInterval(setReykjavikTime, 1000);
setupThemeToggle();
setupChips();
