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

  function createSolidSvgIcon(shapes, size = 16) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    shapes.forEach((shape) => {
      const el = document.createElementNS(
        "http://www.w3.org/2000/svg",
        shape.tag,
      );
      Object.entries(shape.attrs).forEach(([attr, val]) => {
        el.setAttribute(attr, String(val));
      });
      svg.appendChild(el);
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
        createSolidSvgIcon([
          {
            tag: "rect",
            attrs: {
              x: "3",
              y: "3",
              width: "18",
              height: "18",
              rx: "4",
              fill: "currentColor",
            },
          },
          {
            tag: "circle",
            attrs: {
              cx: "8.1",
              cy: "8.1",
              r: "1.45",
              fill: "var(--surface-card)",
            },
          },
          {
            tag: "rect",
            attrs: {
              x: "6.85",
              y: "10.6",
              width: "2.5",
              height: "6.9",
              rx: "0.6",
              fill: "var(--surface-card)",
            },
          },
          {
            tag: "path",
            attrs: {
              d: "M11.15 10.6h2.4v1.05c.38-.68 1.22-1.22 2.4-1.22 1.85 0 2.65 1.15 2.65 3.1v3.87h-2.5v-3.45c0-.95-.38-1.52-1.22-1.52-.72 0-1.18.48-1.33 1.05-.05.16-.05.38-.05.6v3.37h-2.35V10.6Z",
              fill: "var(--surface-card)",
            },
          },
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
        createSolidSvgIcon([
          {
            tag: "rect",
            attrs: {
              x: "2.5",
              y: "5",
              width: "19",
              height: "14",
              rx: "4.2",
              fill: "currentColor",
            },
          },
          {
            tag: "path",
            attrs: {
              d: "m10.2 8.9 5.3 3.1-5.3 3.1V8.9Z",
              fill: "var(--surface-card)",
            },
          },
        ]),
      );
    } else if (key.includes("letterboxd")) {
      link.appendChild(
        createSolidSvgIcon([
          {
            tag: "circle",
            attrs: {
              cx: "6.4",
              cy: "12",
              r: "3.7",
              fill: "currentColor",
              opacity: "0.78",
            },
          },
          {
            tag: "circle",
            attrs: {
              cx: "17.6",
              cy: "12",
              r: "3.7",
              fill: "currentColor",
              opacity: "0.58",
            },
          },
          {
            tag: "circle",
            attrs: {
              cx: "12",
              cy: "12",
              r: "3.7",
              fill: "currentColor",
            },
          },
        ]),
      );
    } else if (key.includes("strava")) {
      link.appendChild(
        createSolidSvgIcon([
          {
            tag: "path",
            attrs: {
              d: "M10.4 4.2 5.4 13.8h3.1l1.9-3.7 1.9 3.7h3L10.4 4.2Z",
              fill: "currentColor",
            },
          },
          {
            tag: "path",
            attrs: {
              d: "m13.5 13.8 1.6 3.3 1.6-3.3h2.6l-4.2 8.2-4.2-8.2h2.6Z",
              fill: "currentColor",
              opacity: "0.72",
            },
          },
        ]),
      );
    } else if (key.includes("spotify")) {
      link.appendChild(
        createSolidSvgIcon([
          {
            tag: "circle",
            attrs: {
              cx: "12",
              cy: "12",
              r: "9.5",
              fill: "currentColor",
            },
          },
          {
            tag: "path",
            attrs: {
              d: "M7.5 9.7c3-.7 6.2-.5 9 1.1",
              fill: "none",
              stroke: "var(--surface-card)",
              "stroke-width": "1.7",
              "stroke-linecap": "round",
            },
          },
          {
            tag: "path",
            attrs: {
              d: "M8.2 12.4c2.5-.6 5.2-.4 7.5.9",
              fill: "none",
              stroke: "var(--surface-card)",
              "stroke-width": "1.55",
              "stroke-linecap": "round",
            },
          },
          {
            tag: "path",
            attrs: {
              d: "M8.9 15c2-.5 4.1-.3 6 .7",
              fill: "none",
              stroke: "var(--surface-card)",
              "stroke-width": "1.45",
              "stroke-linecap": "round",
            },
          },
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
      link.rel = "noreferrer";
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
