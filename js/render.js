(function () {
  function getPortfolioData() {
    if (typeof KIYO_PORTFOLIO !== "undefined" && KIYO_PORTFOLIO) {
      return KIYO_PORTFOLIO;
    }
    if (window.KIYO_PORTFOLIO) {
      return window.KIYO_PORTFOLIO;
    }
    return null;
  }

  function createSvgIcon(paths, size = 16) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    paths.forEach((d) => {
      const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      path.setAttribute("d", d);
      svg.appendChild(path);
    });

    return svg;
  }

  function appendContactIcon(link, item) {
    const key = String(item.label || "").toLowerCase();

    if (key.includes("email") || key.includes("mail")) {
      link.appendChild(
        createSvgIcon([
          "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
          "m22 6-10 7L2 6",
        ]),
      );
    } else if (key.includes("linkedin")) {
      link.appendChild(
        createSvgIcon([
          "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
          "M2 9h4v12H2z",
          "M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
        ]),
      );
    } else if (key.includes("instagram")) {
      link.appendChild(
        createSvgIcon([
          "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
          "M17.5 6.5h.01",
          "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2z",
        ]),
      );
    } else if (key.includes("youtube")) {
      link.appendChild(
        createSvgIcon([
          "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z",
          "m9.75 15.02 5.75-3.27-5.75-3.27v6.54z",
        ]),
      );
    } else if (key.includes("letterboxd")) {
      link.appendChild(
        createSvgIcon([
          "M7.5 12m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
          "M12 12m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
          "M16.5 12m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
        ]),
      );
    } else if (key.includes("strava")) {
      link.appendChild(
        createSvgIcon([
          "m15 3 4 8h-3l-1-2.2L14 11h-3l4-8z",
          "m9 11 2.5 5L14 11h2.5L11.5 21 6.5 11H9z",
        ]),
      );
    } else {
      const span = document.createElement("span");
      span.style.fontSize = "0.72rem";
      span.style.fontWeight = "600";
      span.textContent = (item.label || "?").slice(0, 2).toUpperCase();
      link.appendChild(span);
    }
  }

  function renderSocialIcons() {
    const container = document.getElementById("heroSocialIcons");
    const data = getPortfolioData();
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

      const titleText = item.handle
        ? `${item.label} (${item.handle})`
        : item.label;
      link.setAttribute("aria-label", titleText);
      link.setAttribute("title", titleText);

      if (isExternal) {
        link.target = "_blank";
        link.rel = "noreferrer";
      }

      appendContactIcon(link, item);
      container.appendChild(link);
    });

    return true;
  }

  function getProjectRows(project) {
    const titleKey = String(project.title || "").toLowerCase();

    if (titleKey.includes("si-taqwa")) {
      return [
        { label: "Fokus", value: "SSO, SPMB & Rapor" },
        { label: "Platform", value: "Web Portal" },
        { label: "Status", value: "Aktif" },
      ];
    }

    if (titleKey.includes("workgrid")) {
      return [
        { label: "Fokus", value: "Kanban & Multi-tenant" },
        { label: "Stack", value: "Supabase Realtime" },
        { label: "Status", value: "Live Demo" },
      ];
    }

    if (titleKey.includes("deskspace")) {
      return [
        { label: "Fokus", value: "2D Canvas & Wave" },
        { label: "Stack", value: "HTML5 & Realtime" },
        { label: "Status", value: "Aktif" },
      ];
    }

    if (titleKey.includes("galeri warna")) {
      return [
        { label: "Fokus", value: "Pameran Seni 3D" },
        { label: "Platform", value: "Web Browser" },
        { label: "Status", value: "Aktif" },
      ];
    }

    return [
      { label: "Fokus", value: project.badge || "Sistem Digital" },
      { label: "Platform", value: "Web App" },
      { label: "Status", value: "Aktif" },
    ];
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    const data = getPortfolioData();
    const projects = data && Array.isArray(data.projects) ? data.projects : [];
    if (!grid || projects.length === 0) return false;

    grid.innerHTML = "";

    projects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const topBlock = document.createElement("div");
      topBlock.className = "project-main";

      if (project.badge) {
        const badge = document.createElement("span");
        badge.className = "project-badge";
        badge.textContent = project.badge;
        topBlock.appendChild(badge);
      }

      const title = document.createElement("h3");
      title.textContent = project.title;
      topBlock.appendChild(title);

      const desc = document.createElement("p");
      desc.textContent = project.description;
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

      const link = document.createElement("a");
      link.className = "project-link";
      link.href = project.url || "#projects";

      if (/^https?:\/\//i.test(link.href)) {
        link.target = "_blank";
        link.rel = "noreferrer";
      }

      const linkText = document.createElement("span");
      linkText.textContent = project.cta || "Buka Proyek";

      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";

      link.appendChild(linkText);
      link.appendChild(arrow);

      bottomBlock.appendChild(table);
      bottomBlock.appendChild(link);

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
