// Project Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Day / Night Theme Toggle
const themeToggle = document.getElementById("themeToggle");

function syncTrustpilotTheme(theme) {
  const tpTheme = theme === "night" ? "dark" : "light";
  const widgets = document.querySelectorAll(".trustpilot-widget");
  widgets.forEach((w) => w.setAttribute("data-theme", tpTheme));
  if (window.Trustpilot && typeof window.Trustpilot.loadFromElement === "function") {
    widgets.forEach((w) => window.Trustpilot.loadFromElement(w, true));
  }
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "night" || savedTheme === "day") {
  document.documentElement.setAttribute("data-theme", savedTheme);
  syncTrustpilotTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "night" ? "day" : "night";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
  syncTrustpilotTheme(next);
});

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();
