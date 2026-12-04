(function () {
  const SHOWCASE_ITEMS = [
    {
      id: "ruang-3d",
      tabLabel: "Ruang Pameran 3D",
      badge: "Ruang 3D Interaktif",
      title: "Menjelajahi Lukisan di Ruang Pameran 3D",
      desc: "Karya lukisan terpajang berderet pada dinding galeri dengan lantai kayu dan navigasi bantu seperti Pemandu, Denah Full, serta tombol kembali ke Landing Page.",
      src: "../assets/floor-galeri.webp",
      alt: "Ruang pameran 3D Galeri Warna dengan karya lukisan terpajang",
      caption:
        "Ruang pameran 3D interaktif tempat pengunjung menelusuri karya lukisan secara langsung.",
      tags: ["Ruang 3D", "Pemandu", "Denah Full", "ARTMOSTFER"],
    },
    {
      id: "resepsionis-3d",
      tabLabel: "Meja Resepsionis",
      badge: "Interaksi Ruang",
      title: "Meja Resepsionis & Aksi Ambil Buku",
      desc: "Pengunjung disambut di area resepsionis ruang 3D dengan titik interaksi 'Ambil Buku' untuk membuka informasi kurasi dan panduan pameran.",
      src: "../assets/receptionist-galeri.webp",
      alt: "Meja resepsionis di ruang 3D dengan tombol interaksi Ambil Buku",
      caption:
        "Meja resepsionis di ruang 3D yang menghubungkan pengunjung dengan buku panduan pameran.",
      tags: ["Meja Resepsionis", "Ambil Buku", "Alur Masuk 3D"],
    },
    {
      id: "buku-panduan",
      tabLabel: "Buku Panduan & Kurasi",
      badge: "Kurasi Pameran",
      title: "Buku Panduan, Kurasi & Daftar Karya",
      desc: "Menyajikan ringkasan kurasi pameran, jadwal tayang, jumlah ruang dan karya, angkatan yang terlibat, serta daftar karya yang bisa langsung dituju.",
      src: "../assets/guestbook-popup-detail-galeri.webp",
      alt: "Buku panduan dan kurasi pameran Papua Bukan Tanah Kosong",
      caption:
        "Buku panduan dan kurasi pameran yang merangkum tema, angkatan, dan daftar karya.",
      tags: ["Buku Panduan", "Kurasi", "Daftar Karya"],
    },
    {
      id: "buku-tamu",
      tabLabel: "Buku Tamu",
      badge: "Identitas Pengunjung",
      title: "Buku Tamu Sebelum Masuk Ruang 3D",
      desc: "Memungkinkan pengunjung memilih peran—Murid / Orang Tua, Guru, atau Tamu Umum—dan memasukkan nama panggilan sebelum memasuki ruang 3D.",
      src: "../assets/guestbook-galeri.webp",
      alt: "Modal Buku Tamu Pameran sebelum masuk ke ruang 3D",
      caption:
        "Buku tamu pameran untuk mencatat peran dan nama pengunjung sebelum masuk ruang 3D.",
      tags: ["Buku Tamu", "Murid / Orang Tua", "Guru", "Tamu Umum"],
    },
  ];

  function initGaleriWarnaDetail() {
    const tabsEl = document.getElementById("gw-tabs");
    const stageImgEl = document.getElementById("gw-stage-img");
    const stageFrameEl = document.getElementById("gw-stage-frame");
    const stageBadgeEl = document.getElementById("gw-stage-badge");
    const stageTitleEl = document.getElementById("gw-stage-title");
    const stageDescEl = document.getElementById("gw-stage-desc");
    const stageTagsEl = document.getElementById("gw-stage-tags");
    const openLightboxBtn = document.getElementById("gw-open-lightbox-btn");

    const lightboxEl = document.getElementById("gw-lightbox");
    const lightboxTitleEl = document.getElementById("gw-lightbox-title");
    const lightboxImgEl = document.getElementById("gw-lightbox-img");
    const lightboxCaptionEl = document.getElementById("gw-lightbox-caption");
    const lightboxCloseBtn = document.getElementById("gw-lightbox-close");

    if (!tabsEl || !stageImgEl || !lightboxEl) return;
    if (tabsEl.dataset.bound === "true") return;
    tabsEl.dataset.bound = "true";

    let activeIndex = 0;

    function openLightbox(data) {
      lightboxTitleEl.textContent = data.title || "Cuplikan";
      lightboxImgEl.src = data.src || "";
      lightboxImgEl.alt = data.alt || data.title || "Cuplikan Galeri Warna";
      lightboxCaptionEl.textContent = data.caption || data.desc || "";
      lightboxEl.classList.add("is-open");
      if (lightboxCloseBtn) lightboxCloseBtn.focus();
    }

    function closeLightbox() {
      lightboxEl.classList.remove("is-open");
    }

    function renderStage(index) {
      activeIndex = index;
      const item = SHOWCASE_ITEMS[index];
      if (!item) return;

      Array.from(tabsEl.children).forEach((btn, idx) => {
        const selected = idx === index;
        btn.classList.toggle("is-active", selected);
        btn.setAttribute("aria-selected", String(selected));
      });

      stageImgEl.src = item.src;
      stageImgEl.alt = item.alt;
      stageBadgeEl.textContent = item.badge;
      stageTitleEl.textContent = item.title;
      stageDescEl.textContent = item.desc;

      stageTagsEl.innerHTML = "";
      item.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.className = "gw-tag";
        span.textContent = tag;
        stageTagsEl.appendChild(span);
      });
    }

    SHOWCASE_ITEMS.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gw-tab" + (idx === 0 ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.textContent = item.tabLabel;
      btn.addEventListener("click", () => renderStage(idx));
      tabsEl.appendChild(btn);
    });

    renderStage(0);

    if (stageFrameEl) {
      stageFrameEl.addEventListener("click", () =>
        openLightbox(SHOWCASE_ITEMS[activeIndex]),
      );
      stageFrameEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(SHOWCASE_ITEMS[activeIndex]);
        }
      });
    }

    if (openLightboxBtn) {
      openLightboxBtn.addEventListener("click", () =>
        openLightbox(SHOWCASE_ITEMS[activeIndex]),
      );
    }

    document.querySelectorAll(".gw-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const img = thumb.querySelector("img");
        openLightbox({
          title: thumb.dataset.title || "Cuplikan Proyek",
          src: thumb.dataset.src || (img ? img.src : ""),
          alt: img ? img.alt : thumb.dataset.title || "",
          caption: thumb.dataset.caption || "",
        });
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", closeLightbox);
    }

    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightboxEl.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  initGaleriWarnaDetail();
  document.addEventListener("DOMContentLoaded", initGaleriWarnaDetail);
})();
