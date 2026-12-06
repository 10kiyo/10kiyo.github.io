function createCard(item) {
  const a = document.createElement("a");
  a.className = `link-card${item.primary ? " primary" : ""}`;
  a.href = item.url;

  if (!item.url.startsWith("#") && !item.url.startsWith("mailto:")) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }

  const main = document.createElement("div");
  main.className = "card-main";

  if (item.icon) {
    const logoBox = document.createElement("span");
    logoBox.className = "card-logo";
    logoBox.setAttribute("aria-hidden", "true");
    logoBox.innerHTML = `<svg viewBox="0 0 24 24">${item.icon}</svg>`;
    main.appendChild(logoBox);
  }

  const body = document.createElement("div");
  body.className = "card-body";

  const top = document.createElement("div");
  top.className = "card-top";

  const title = document.createElement("div");
  title.className = "link-title";
  title.textContent = item.title;
  top.appendChild(title);

  if (item.badge) {
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = item.badge;
    top.appendChild(pill);
  }

  body.appendChild(top);

  if (item.description) {
    const desc = document.createElement("p");
    desc.className = "link-desc";
    desc.textContent = item.description;
    body.appendChild(desc);
  }

  main.appendChild(body);

  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.textContent = "↗";

  a.appendChild(main);
  a.appendChild(arrow);
  return a;
}

function createPlainIconLink(item) {
  const a = document.createElement("a");
  a.className = `plain-icon-link icon-${item.id}`;
  a.href = item.url;
  a.title = `${item.label} (${item.handle})`;
  a.setAttribute("aria-label", `${item.label} — ${item.handle}`);

  if (!item.url.startsWith("#") && !item.url.startsWith("mailto:")) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }

  a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${item.icon}</svg>`;
  return a;
}

function renderSection(containerId, items, renderer) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(items)) return;

  items.forEach((item) => {
    container.appendChild(renderer(item));
  });
}

function showToast(message) {
  const toast = document.getElementById("share-toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function initShareButton() {
  const shareBtn = document.getElementById("share-page-btn");
  if (!shareBtn) return;

  shareBtn.addEventListener("click", async () => {
    const shareUrl =
      window.location.protocol === "file:"
        ? "https://link.ekiyogawanto.my.id"
        : window.location.href;

    const shareData = {
      title: "Link — Eki Yogawanto (Kiyo)",
      text: "Tautan kelas seni rupa, ekskul lukis, galeri 3D, dan proyek digital Eki Yogawanto.",
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Link halaman disalin!");
      } else {
        showToast(shareUrl);
      }
    } catch (err) {
      if (err && err.name !== "AbortError") {
        showToast("Gagal membagikan link");
      }
    }
  });
}

const contactLinks = KIYO_PORTFOLIO.quickLinks.filter((item) =>
  ["web", "email", "linkedin"].includes(item.id),
);
const socialLinks = KIYO_PORTFOLIO.quickLinks.filter(
  (item) => !["web", "email", "linkedin"].includes(item.id),
);

renderSection("contact-row", contactLinks, createPlainIconLink);
renderSection("social-row", socialLinks, createPlainIconLink);
renderSection("school-links", KIYO_PORTFOLIO.school, createCard);
renderSection("shop-links", KIYO_PORTFOLIO.shop, createCard);
renderSection("project-links", KIYO_PORTFOLIO.projects, createCard);
initShareButton();
