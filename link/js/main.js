const LINK_ICONS = {
  web: `<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`,
  email: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`,
  linkedin: `<rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" stroke="none"/><circle cx="8.1" cy="8.1" r="1.45" fill="#ffffff" stroke="none"/><rect x="6.85" y="10.6" width="2.5" height="6.9" rx="0.6" fill="#ffffff" stroke="none"/><path d="M11.15 10.6h2.4v1.05c.38-.68 1.22-1.22 2.4-1.22 1.85 0 2.65 1.15 2.65 3.1v3.87h-2.5v-3.45c0-.95-.38-1.52-1.22-1.52-.72 0-1.18.48-1.33 1.05-.05.16-.05.38-.05.6v3.37h-2.35V10.6Z" fill="#ffffff" stroke="none"/>`,
  instagram: `<g transform="translate(2.4 2.4) scale(0.8)"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" fill="currentColor" stroke="none"/></g>`,
  youtube: `<g transform="translate(2.4 2.4) scale(0.8)"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="currentColor" stroke="none"/></g>`,
  spotify: `<g transform="translate(2.4 2.4) scale(0.8)"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" fill="currentColor" stroke="none"/></g>`,
  pinterest: `<g transform="translate(2.4 2.4) scale(0.8)"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" fill="currentColor" stroke="none"/></g>`,
  letterboxd: `<g transform="translate(2.4 2.4) scale(0.8)"><path d="M8.224 14.352a4.447 4.447 0 0 1-3.775 2.092C1.992 16.444 0 14.454 0 12s1.992-4.444 4.45-4.444c1.592 0 2.988.836 3.774 2.092-.427.682-.673 1.488-.673 2.352s.246 1.67.673 2.352zM15.101 12c0-.864.247-1.67.674-2.352-.786-1.256-2.183-2.092-3.775-2.092s-2.989.836-3.775 2.092c.427.682.674 1.488.674 2.352s-.247 1.67-.674 2.352c.786 1.256 2.183 2.092 3.775 2.092s2.989-.836 3.775-2.092A4.42 4.42 0 0 1 15.1 12zm4.45-4.444a4.447 4.447 0 0 0-3.775 2.092c.427.682.673 1.488.673 2.352s-.246 1.67-.673 2.352a4.447 4.447 0 0 0 3.775 2.092C22.008 16.444 24 14.454 24 12s-1.992-4.444-4.45-4.444z" fill="currentColor" stroke="none"/></g>`,
  strava: `<g transform="translate(2.4 2.4) scale(0.8)"><path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" fill="currentColor" stroke="none"/></g>`,
  shop: `<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>`,
  gallery: `<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m8 14 3-3 2 2 3-4 2 3"/><path d="M12 18v3"/><path d="M8 21h8"/>`,
  brush: `<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>`,
  school: `<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>`,
  kanban: `<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="11" rx="1"/><rect x="17" y="4" width="4" height="14" rx="1"/>`,
  office: `<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/><circle cx="9.5" cy="10.5" r="1"/><circle cx="14.5" cy="10.5" r="1"/>`,
};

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

  const iconSvg = item.icon || LINK_ICONS[item.iconKey];
  if (iconSvg) {
    const logoBox = document.createElement("span");
    logoBox.className = "card-logo";
    logoBox.setAttribute("aria-hidden", "true");
    logoBox.innerHTML = `<svg viewBox="0 0 24 24">${iconSvg}</svg>`;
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

  const iconSvg = item.icon || LINK_ICONS[item.id];
  if (iconSvg) {
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${iconSvg}</svg>`;
  }
  return a;
}

function renderSection(containerId, items, renderer) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(items)) return;

  container.innerHTML = "";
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

function initLinkPage() {
  const siteData =
    typeof KIYO_SITE_DATA !== "undefined" && KIYO_SITE_DATA
      ? KIYO_SITE_DATA
      : window.KIYO_SITE_DATA;

  if (!siteData) return;

  const profile = siteData.profile || {};
  const contacts = Array.isArray(siteData.contacts) ? siteData.contacts : [];
  const allProjects = Array.isArray(siteData.projects) ? siteData.projects : [];

  const quickLinks = [
    ...(profile.website
      ? [
          {
            id: "web",
            label: "Profil & Portofolio Lengkap",
            handle: profile.handleText || "ekiyogawanto.my.id",
            url: profile.website,
          },
        ]
      : []),
    ...contacts,
  ];

  const contactLinks = quickLinks.filter((item) =>
    ["web", "email", "linkedin"].includes(item.id),
  );
  const socialLinks = quickLinks.filter(
    (item) => !["web", "email", "linkedin"].includes(item.id),
  );

  const shopItems = [
    {
      id: "kiyo-studio",
      title: "Kiyo Studio | Modul & Akses Digital",
      badge: "QRIS · Instan",
      url: "https://shop.ekiyogawanto.my.id",
      description:
        "Katalog modul digital, pembayaran QRIS, dan akses unduh modul terverifikasi.",
      primary: true,
      iconKey: "shop",
    },
  ];

  const schoolItems = [
    {
      id: "galeri-warna",
      title: "Galeri Warna | 3D Virtual Gallery",
      badge: "3D Virtual Gallery",
      url: "https://galeri.ekiyogawanto.my.id",
      description: "Ruang pameran 3D karya lukis langsung dari browser.",
      primary: true,
      iconKey: "gallery",
    },
    {
      id: "ekskul-lukis",
      title: "Dokumentasi Ekskul Lukis",
      badge: "22/23 - 26/27",
      url: "#dokumentasi-ekskul",
      description: "Arsip kegiatan & karya ekskul lukis per tahun ajaran.",
      iconKey: "brush",
    },
  ];

  const iconMapById = {
    "si-taqwa": "school",
    workgrid: "kanban",
    deskspace: "office",
  };

  const projectItems = allProjects
    .filter((p) => p.showInLink !== false)
    .map((p) => ({
      title: p.title,
      badge: p.badgeLink || p.badge,
      url: p.url,
      description: p.shortDesc || p.description || "",
      iconKey: iconMapById[p.id] || "office",
    }));

  renderSection("contact-row", contactLinks, createPlainIconLink);
  renderSection("social-row", socialLinks, createPlainIconLink);
  renderSection("school-links", schoolItems, createCard);
  renderSection("shop-links", shopItems, createCard);
  renderSection("project-links", projectItems, createCard);
}

initLinkPage();
initShareButton();
