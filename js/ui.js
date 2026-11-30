const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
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
}

const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("contrast-mode");
  });
}

const skillChips = document.querySelectorAll("#skillChips .chip");
skillChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const alreadySelected = chip.classList.contains("selected");
    skillChips.forEach((c) => c.classList.remove("selected"));
    if (!alreadySelected) chip.classList.add("selected");
  });
});
