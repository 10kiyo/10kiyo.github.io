const KIYO_MOON_ICON = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
`;

const KIYO_SUN_ICON = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
`;

function syncKiyoThemeToggle(themeToggle) {
  if (!themeToggle) return;
  const isDark =
    document.body.classList.contains("contrast-mode") ||
    document.body.classList.contains("dark-mode");

  themeToggle.innerHTML = isDark ? KIYO_SUN_ICON : KIYO_MOON_ICON;
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap",
  );
  themeToggle.setAttribute(
    "title",
    isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap",
  );
}

function initKiyoUi() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks && menuToggle.dataset.bound !== "true") {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        document
          .querySelectorAll(".nav-link")
          .forEach((el) => el.classList.remove("active"));
        link.classList.add("active");
      });
    });

    menuToggle.dataset.bound = "true";
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    syncKiyoThemeToggle(themeToggle);

    if (themeToggle.dataset.bound !== "true") {
      themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("contrast-mode");
        syncKiyoThemeToggle(themeToggle);
      });
      themeToggle.dataset.bound = "true";
    }
  }

  const skillChips = document.querySelectorAll("#skillChips .chip");
  skillChips.forEach((chip) => {
    if (chip.dataset.bound === "true") return;
    chip.addEventListener("click", () => {
      const alreadySelected = chip.classList.contains("selected");
      skillChips.forEach((c) => c.classList.remove("selected"));
      if (!alreadySelected) chip.classList.add("selected");
    });
    chip.dataset.bound = "true";
  });
}

initKiyoUi();
document.addEventListener("DOMContentLoaded", initKiyoUi);
document.addEventListener("partials:loaded", initKiyoUi);
