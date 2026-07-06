// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Generic accordion toggler: works for .scheme-card and .faq-item
function initAccordions(selector, toggleSelector) {
  document.querySelectorAll(selector).forEach((card) => {
    const toggle = card.querySelector(toggleSelector);
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      const isOpen = card.getAttribute("data-open") === "true";
      card.setAttribute("data-open", String(!isOpen));
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });
  });
}
initAccordions(".scheme-card", ".scheme-toggle");
initAccordions(".faq-item", ".faq-toggle");

// Open a specific scheme card if the URL has a matching hash (e.g. schemes.html#vishwakarma)
if (window.location.hash) {
  const target = document.querySelector(
    `.scheme-card${CSS.escape(window.location.hash)}`
  );
  if (target) {
    target.setAttribute("data-open", "true");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
