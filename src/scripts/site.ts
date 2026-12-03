// Homepage interactions: mobile menu, before/after switch, bottom call bar, one-open FAQ. No libraries.

// Mobile menu (details/summary): close after choosing an anchor and on Escape.
const menu = document.querySelector<HTMLDetailsElement>(".menu");
if (menu) {
  menu.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector<HTMLElement>("summary")?.focus();
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches) menu.open = false; });
}

// Before / after: one switch for all three pairs.
const grid = document.querySelector<HTMLElement>(".results__grid");
const toggles = document.querySelectorAll<HTMLButtonElement>(".ba-toggle__btn");
toggles.forEach((btn) => {
  btn.addEventListener("click", () => {
    const state = btn.dataset.ba || "after";
    if (grid) grid.dataset.state = state;
    toggles.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  });
});

// Bottom bar on phones: shown once the first screen is scrolled past.
const bar = document.querySelector<HTMLElement>(".callbar");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([entry]) => {
    bar.classList.toggle("is-shown", !entry.isIntersecting);
  }, { rootMargin: "-40% 0px 0px 0px" });
  io.observe(hero);
} else if (bar) {
  bar.classList.add("is-shown");
}

// FAQ: one item open at a time (fallback for browsers without <details name>).
const items = document.querySelectorAll<HTMLDetailsElement>(".qa");
items.forEach((d) => {
  d.addEventListener("toggle", () => {
    if (d.open) items.forEach((o) => { if (o !== d && o.open) o.open = false; });
  });
});

// First screen never waits for scroll: everything inside #hero reveals on load (CSS turns the motion off for reduced-motion).
const heroItems = document.querySelectorAll<HTMLElement>("#hero [data-reveal]");
requestAnimationFrame(() => requestAnimationFrame(() => heroItems.forEach((el) => el.classList.add("is-visible"))));
