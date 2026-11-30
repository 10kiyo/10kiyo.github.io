function formatProjectTitle(title) {
  return title.replace(/(SI[–-]TAQWA)/gi, '<span class="nowrap">$1</span>');
}

function renderKiyoSections() {
  const iconSvgMap = {
    Email:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    LinkedIn:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    Instagram:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    YouTube:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.5 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
    Letterboxd:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><circle cx="7" cy="12" r="4"/><circle cx="12" cy="12" r="4" fill-opacity="0.7"/><circle cx="17" cy="12" r="4" fill-opacity="0.45"/></svg>',
    Strava:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  };

  if (typeof KIYO_PORTFOLIO === "undefined") return;

  const heroSocialIcons = document.getElementById("heroSocialIcons");
  if (heroSocialIcons && heroSocialIcons.dataset.rendered !== "true") {
    heroSocialIcons.innerHTML = KIYO_PORTFOLIO.contacts
      .map((c) => {
        const ext = c.url.startsWith("http")
          ? 'target="_blank" rel="noreferrer"'
          : "";
        return `<a href="${c.url}" ${ext} class="social-btn" aria-label="${c.label} — ${c.handle}" title="${c.label} (${c.handle})">${iconSvgMap[c.label] || c.label[0]}</a>`;
      })
      .join("");
    heroSocialIcons.dataset.rendered = "true";
  }

  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid && projectsGrid.dataset.rendered !== "true") {
    projectsGrid.innerHTML = KIYO_PORTFOLIO.projects
      .map(
        (item) => `
          <article class="project-card">
            <div>
              <span class="project-badge">${item.badge}</span>
              <h3>${formatProjectTitle(item.title)}</h3>
              <p>${item.description}</p>
            </div>
            <a href="${item.url}" target="_blank" rel="noreferrer" class="project-link">
              <span>${item.cta}</span><span aria-hidden="true">↗</span>
            </a>
          </article>
        `,
      )
      .join("");
    projectsGrid.dataset.rendered = "true";
  }
}

renderKiyoSections();
document.addEventListener("DOMContentLoaded", renderKiyoSections);
document.addEventListener("partials:loaded", renderKiyoSections);
