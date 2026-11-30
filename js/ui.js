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
  if (themeToggle && themeToggle.dataset.bound !== "true") {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("contrast-mode");
    });
    themeToggle.dataset.bound = "true";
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
