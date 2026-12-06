(function () {
  function getSiteData() {
    if (typeof KIYO_SITE_DATA !== "undefined" && KIYO_SITE_DATA) {
      return KIYO_SITE_DATA;
    }
    if (window.KIYO_SITE_DATA) {
      return window.KIYO_SITE_DATA;
    }
    return null;
  }

  const MONO_CONTACT_ICONS = {
    web: `<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M2.5 12h19" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M12 2.5a14.5 14.5 0 0 1 3.8 9.5 14.5 14.5 0 0 1-3.8 9.5 14.5 14.5 0 0 1-3.8-9.5A14.5 14.5 0 0 1 12 2.5z" fill="none" stroke="currentColor" stroke-width="1.75"/>`,
    email: `<rect x="3" y="5" width="18" height="14" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="m3.5 7 8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>`,
    linkedin: `<rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor"/><g fill="var(--surface-card)"><circle cx="8.1" cy="8.1" r="1.45"/><rect x="6.85" y="10.6" width="2.5" height="6.9" rx="0.6"/><path d="M11.15 10.6h2.4v1.05c.38-.68 1.22-1.22 2.4-1.22 1.85 0 2.65 1.15 2.65 3.1v3.87h-2.5v-3.45c0-.95-.38-1.52-1.22-1.52-.72 0-1.18.48-1.33 1.05-.05.16-.05.38-.05.6v3.37h-2.35V10.6Z"/></g>`,
    instagram: `<g transform="translate(2.4 2.4) scale(0.8)" fill="currentColor"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></g>`,
    youtube: `<g transform="translate(2.4 2.4) scale(0.8)" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></g>`,
    spotify: `<g transform="translate(2.4 2.4) scale(0.8)" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></g>`,
    pinterest: `<g transform="translate(2.4 2.4) scale(0.8)" fill="currentColor"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></g>`,
    letterboxd: `<g transform="translate(2.4 2.4) scale(0.8)" fill="currentColor"><path d="M8.224 14.352a4.447 4.447 0 0 1-3.775 2.092C1.992 16.444 0 14.454 0 12s1.992-4.444 4.45-4.444c1.592 0 2.988.836 3.774 2.092-.427.682-.673 1.488-.673 2.352s.246 1.67.673 2.352zM15.101 12c0-.864.247-1.67.674-2.352-.786-1.256-2.183-2.092-3.775-2.092s-2.989.836-3.775 2.092c.427.682.674 1.488.674 2.352s-.247 1.67-.674 2.352c.786 1.256 2.183 2.092 3.775 2.092s2.989-.836 3.775-2.092A4.42 4.42 0 0 1 15.1 12zm4.45-4.444a4.447 4.447 0 0 0-3.775 2.092c.427.682.673 1.488.673 2.352s-.246 1.67-.673 2.352a4.447 4.447 0 0 0 3.775 2.092C22.008 16.444 24 14.454 24 12s-1.992-4.444-4.45-4.444z"/></g>`,
    strava: `<g transform="translate(2.4 2.4) scale(0.8)" fill="currentColor"><path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169"/></g>`,
  };

  function resolveIconKey(item) {
    const key = String(item.id || item.label || "").toLowerCase();
    if (key.includes("web") || key.includes("profil") || key.includes("site"))
      return "web";
    if (key.includes("email") || key.includes("mail")) return "email";
    if (key.includes("linkedin")) return "linkedin";
    if (key.includes("instagram") || key === "ig") return "instagram";
    if (key.includes("youtube") || key === "yt") return "youtube";
    if (key.includes("spotify")) return "spotify";
    if (key.includes("pinterest")) return "pinterest";
    if (key.includes("letterboxd")) return "letterboxd";
    if (key.includes("strava")) return "strava";
    return null;
  }

  function appendContactIcon(link, item) {
    const iconKey = resolveIconKey(item);
    if (iconKey && MONO_CONTACT_ICONS[iconKey]) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("width", "16");
      svg.setAttribute("height", "16");
      svg.setAttribute("aria-hidden", "true");
      svg.style.color = "currentColor";
      svg.innerHTML = MONO_CONTACT_ICONS[iconKey];
      link.appendChild(svg);
      return;
    }

    const span = document.createElement("span");
    span.style.fontSize = "0.72rem";
    span.style.fontWeight = "600";
    span.textContent = (item.label || "?").slice(0, 2).toUpperCase();
    link.appendChild(span);
  }

  function renderSocialIcons() {
    const container = document.getElementById("heroSocialIcons");
    const data = getSiteData();
    const contacts = data && Array.isArray(data.contacts) ? data.contacts : [];
    if (!container || contacts.length === 0) return false;

    container.innerHTML = "";

    contacts.forEach((item) => {
      const url = item.url || "#home";
      const isMail = url.startsWith("mailto:");
      const isExternal = !isMail && /^https?:\/\//i.test(url);

      const link = document.createElement("a");
      link.href = url;
      link.className = "social-btn";
      link.style.color = "inherit";

      const titleText = item.handle
        ? `${item.label} (${item.handle})`
        : item.label;
      link.setAttribute("aria-label", titleText);
      link.setAttribute("title", titleText);

      if (isExternal) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      appendContactIcon(link, item);
      container.appendChild(link);
    });

    return true;
  }

  function getProjectRows(project) {
    const key = String(project.id || project.title || "").toLowerCase();

    if (key.includes("si-taqwa")) {
      return [
        { label: "Fokus", value: "SSO, SPMB & Rapor" },
        { label: "Platform", value: "Web Portal" },
        { label: "Status", value: "Aktif" },
      ];
    }

    if (key.includes("workgrid")) {
      return [
        { label: "Fokus", value: "Kanban & Multi-tenant" },
        { label: "Stack", value: "Supabase Realtime" },
        { label: "Status", value: "Live Demo" },
      ];
    }

    if (key.includes("deskspace")) {
      return [
        { label: "Fokus", value: "2D Canvas & Wave" },
        { label: "Stack", value: "HTML5 & Realtime" },
        { label: "Status", value: "Aktif" },
      ];
    }

    if (key.includes("galeri")) {
      return [
        { label: "Fokus", value: "Pameran Seni 3D" },
        { label: "Platform", value: "Web Browser" },
        { label: "Status", value: "Aktif" },
      ];
    }

    return [
      { label: "Fokus", value: project.badgeMain || "Sistem Digital" },
      { label: "Platform", value: "Web App" },
      { label: "Status", value: "Aktif" },
    ];
  }

  function createProjectActionLink({
    href,
    text,
    arrowChar,
    isExternal,
    isSecondary = false,
  }) {
    const link = document.createElement("a");
    link.className = isSecondary
      ? "project-link project-link--secondary"
      : "project-link";
    link.href = href;

    if (isExternal) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    const linkText = document.createElement("span");
    linkText.textContent = text;

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = arrowChar;

    link.appendChild(linkText);
    link.appendChild(arrow);

    return link;
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    const data = getSiteData();
    const projects =
      data && Array.isArray(data.projects)
        ? data.projects.filter((p) => p.showInMain !== false)
        : [];
    if (!grid || projects.length === 0) return false;

    grid.innerHTML = "";

    projects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const topBlock = document.createElement("div");
      topBlock.className = "project-main";

      const badgeText = project.badgeMain || project.badge;
      if (badgeText) {
        const badge = document.createElement("span");
        badge.className = "project-badge";
        badge.textContent = badgeText;
        topBlock.appendChild(badge);
      }

      const title = document.createElement("h3");
      title.textContent = project.title;
      topBlock.appendChild(title);

      const desc = document.createElement("p");
      desc.textContent = project.fullDesc || project.description || "";
      topBlock.appendChild(desc);

      const bottomBlock = document.createElement("div");
      bottomBlock.className = "project-footer-group";

      const table = document.createElement("dl");
      table.className = "project-meta-table";

      getProjectRows(project).forEach((row) => {
        const itemRow = document.createElement("div");
        itemRow.className = "project-meta-row";

        const dt = document.createElement("dt");
        dt.textContent = row.label;

        const dd = document.createElement("dd");
        dd.textContent = row.value;

        itemRow.appendChild(dt);
        itemRow.appendChild(dd);
        table.appendChild(itemRow);
      });

      const actionsWrap = document.createElement("div");
      actionsWrap.className = "project-actions";
      actionsWrap.style.display = "flex";
      actionsWrap.style.flexDirection = "column";
      actionsWrap.style.gap = "8px";

      if (project.detailUrl) {
        const isDetailExternal = /^https?:\/\//i.test(project.detailUrl);
        actionsWrap.appendChild(
          createProjectActionLink({
            href: project.detailUrl,
            text: project.detailCta || "Lihat Detail Proyek",
            arrowChar: isDetailExternal ? "↗" : "→",
            isExternal: isDetailExternal,
            isSecondary: true,
          }),
        );
      }

      const targetUrl = project.url || "#projects";
      const isMainExternal = /^https?:\/\//i.test(targetUrl);
      actionsWrap.appendChild(
        createProjectActionLink({
          href: targetUrl,
          text: project.cta || "Buka Proyek",
          arrowChar: isMainExternal ? "↗" : "→",
          isExternal: isMainExternal,
        }),
      );

      bottomBlock.appendChild(table);
      bottomBlock.appendChild(actionsWrap);

      card.appendChild(topBlock);
      card.appendChild(bottomBlock);

      grid.appendChild(card);
    });

    return true;
  }

  function initRender() {
    renderSocialIcons();
    renderProjects();
  }

  document.addEventListener("partials:loaded", initRender);
  window.addEventListener("load", initRender);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRender);
  } else {
    initRender();
  }

  if (typeof MutationObserver !== "undefined") {
    const observer = new MutationObserver(() => {
      const social = document.getElementById("heroSocialIcons");
      if (social && social.children.length === 0) {
        renderSocialIcons();
      }

      const grid = document.getElementById("projectsGrid");
      if (grid && grid.children.length === 0) {
        renderProjects();
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }
})();
