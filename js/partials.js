(async function loadPartials() {
  const targets = Array.from(document.querySelectorAll("[data-partial]"));
  if (!targets.length) {
    document.dispatchEvent(new CustomEvent("partials:loaded"));
    return;
  }

  await Promise.all(
    targets.map(async (el) => {
      const url = el.getAttribute("data-partial");
      if (!url) return;
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const html = await res.text();
        if (html.trim()) {
          el.innerHTML = html;
        }
      } catch (err) {
        console.warn(`Gagal memuat partial ${url}:`, err);
      }
    }),
  );

  document.dispatchEvent(new CustomEvent("partials:loaded"));
})();
