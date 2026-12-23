/* ==========================================================================
   GALLERY — trilingual masonry grid, category filter, and accessible lightbox
   ========================================================================== */
(function () {
  "use strict";

  function lang() {
    return (window.ARM_i18n && window.ARM_i18n.getLang()) || "en";
  }
  function tr(obj) {
    return obj[lang()] || obj.en;
  }
  function t(key) {
    return (window.ARM_i18n && window.ARM_i18n.t(key)) || key;
  }

  /* ---------------------------------------------------------------------
     GALLERY DATA — every path verified against assets/images/gallery/
     sourceType: "own" | "sample"
     --------------------------------------------------------------------- */
  const GALLERY_DATA = [
    {
      title: { en: "Electrical Installation Work", ar: "أعمال التمديدات الكهربائية", bn: "ইলেকট্রিক্যাল ইনস্টলেশন কাজ" },
      category: "electrical",
      image: "assets/images/gallery/electrical-01.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Electrical Distribution Panel", ar: "لوحة التوزيع الكهربائي", bn: "ইলেকট্রিক্যাল ডিস্ট্রিবিউশন প্যানেল" },
      category: "electrical",
      image: "assets/images/gallery/electrical-02.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Electrical Wiring & Finishing", ar: "تمديدات وتشطيبات كهربائية", bn: "ইলেকট্রিক্যাল ওয়্যারিং ও ফিনিশিং" },
      category: "electrical",
      image: "assets/images/gallery/electrical-03.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Bathroom Interior Renovation", ar: "تجديد ديكور الحمام", bn: "বাথরুম ইন্টেরিয়র রেনোভেশন" },
      category: "interior",
      image: "assets/images/gallery/interior-01.jpg",
      sourceType: "sample",
    },
    {
      title: { en: "Drawing Room Renovation", ar: "تجديد غرفة المعيشة", bn: "ড্রয়িং রুম রেনোভেশন" },
      category: "interior",
      image: "assets/images/gallery/interior-02.jpg",
      sourceType: "sample",
    },
    {
      title: { en: "Living Room Interior Finishing", ar: "تشطيب ديكور غرفة الجلوس", bn: "লিভিং রুম ইন্টেরিয়র ফিনিশিং" },
      category: "interior",
      image: "assets/images/gallery/interior-03.jpg",
      sourceType: "own",
    },
    {
      title: { en: "On-Site Mechanical Work", ar: "أعمال ميكانيكية في الموقع", bn: "সাইটে মেকানিক্যাল কাজ" },
      category: "mechanical",
      image: "assets/images/gallery/mechanical-01.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Our Field Team", ar: "فريق العمل الميداني", bn: "আমাদের ফিল্ড টিম" },
      category: "mechanical",
      image: "assets/images/gallery/mechanical-02.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Technical Site Installation", ar: "تركيبات فنية في الموقع", bn: "টেকনিক্যাল সাইট ইনস্টলেশন" },
      category: "mechanical",
      image: "assets/images/gallery/mechanical-03.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Plumbing Line Installation", ar: "تركيب خطوط السباكة", bn: "প্লাম্বিং লাইন ইনস্টলেশন" },
      category: "plumbing",
      image: "assets/images/gallery/plumbing-01.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Sanitary & Pipe Fitting", ar: "الأدوات الصحية وتمديد الأنابيب", bn: "স্যানিটারি ও পাইপ ফিটিং" },
      category: "plumbing",
      image: "assets/images/gallery/plumbing-02.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Water System Plumbing", ar: "أعمال سباكة شبكات المياه", bn: "ওয়াটার সিস্টেম প্লাম্বিং" },
      category: "plumbing",
      image: "assets/images/gallery/plumbing-03.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Interior Wall & Floor Renovation", ar: "ترميم الجدران والأرضيات", bn: "দেয়াল ও ফ্লোর রেনোভেশন" },
      category: "renovation",
      image: "assets/images/gallery/renovation-01.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Room Remodeling & Finishing", ar: "إعادة تصميم وتشطيب الغرف", bn: "রুম রিমডেলিং ও ফিনিশিং" },
      category: "renovation",
      image: "assets/images/gallery/renovation-02.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Completed Renovation Project", ar: "مشروع ترميم منجز", bn: "সম্পন্ন রেনোভেশন প্রজেক্ট" },
      category: "renovation",
      image: "assets/images/gallery/renovation-03.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Washroom Finishing Details", ar: "تفاصيل تشطيب دورة المياه", bn: "ওয়াশরুম ফিনিশিং বিস্তারিত" },
      category: "other",
      image: "assets/images/gallery/other-01.jpg",
      sourceType: "own",
    },
    {
      title: { en: "Tile & Sanitary Detail", ar: "تفاصيل البلاط والأدوات الصحية", bn: "টাইলস ও স্যানিটারি কাজ" },
      category: "other",
      image: "assets/images/gallery/other-02.jpg",
      sourceType: "own",
    },
  ];

  const container = document.getElementById("galleryGrid");
  const filterBar = document.getElementById("galleryFilters");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxSource = document.getElementById("lightboxSource");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (!container) return;

  let activeFilter = "all";
  let currentItems = [];
  let currentIndex = 0;
  let lastTrigger = null;

  function sourceLabel(type) {
    return type === "sample" ? t("galleryPage.sourceSample") : t("galleryPage.sourceOwn");
  }

  /* ---- Render Grid ---- */
  function renderGallery(filter) {
    activeFilter = filter || activeFilter;
    currentItems =
      activeFilter === "all"
        ? GALLERY_DATA
        : GALLERY_DATA.filter((item) => item.category === activeFilter);

    if (!currentItems.length) {
      container.innerHTML = `<div class="no-gallery-item"><p>${t("galleryPage.noImages")}</p></div>`;
      return;
    }

    container.innerHTML = currentItems
      .map((item, idx) => {
        const title = tr(item.title);
        const srcText = sourceLabel(item.sourceType);
        return `
        <figure class="gallery-item" data-index="${idx}" style="animation-delay:${Math.min(idx * 40, 280)}ms" tabindex="0" role="button" aria-label="${title} — ${srcText}">
          <img src="${item.image}" alt="${title}" loading="lazy" decoding="async">
          <figcaption class="g-overlay">
            <span class="g-caption">${title}</span>
            <span class="g-source">${srcText}</span>
          </figcaption>
        </figure>`;
      })
      .join("");
  }

  /* ---- Lightbox ---- */
  function updateLightbox() {
    const item = currentItems[currentIndex];
    if (!item || !lightboxImg) return;
    const title = tr(item.title);
    lightboxImg.src = item.image;
    lightboxImg.alt = title;
    if (lightboxCaption) lightboxCaption.textContent = title;
    if (lightboxSource) lightboxSource.textContent = `${t("galleryPage.sourceLabel")}: ${sourceLabel(item.sourceType)}`;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${currentItems.length}`;
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox || !currentItems[index]) return;
    lastTrigger = triggerEl || document.activeElement;
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function stepLightbox(dir) {
    if (!currentItems.length) return;
    currentIndex = (currentIndex + dir + currentItems.length) % currentItems.length;
    updateLightbox();
  }

  /* ---- Event Delegation ---- */
  container.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-item");
    if (!card) return;
    openLightbox(Number(card.dataset.index), card);
  });

  container.addEventListener("keydown", (e) => {
    const card = e.target.closest(".gallery-item");
    if ((e.key === "Enter" || e.key === " ") && card) {
      e.preventDefault();
      openLightbox(Number(card.dataset.index), card);
    }
  });

  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderGallery(btn.dataset.filter || "all");
    });
  }

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => stepLightbox(-1));
  nextBtn?.addEventListener("click", () => stepLightbox(1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* Swipe support inside lightbox */
  let touchStartX = null;
  lightbox?.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX), { passive: true });
  lightbox?.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
      touchStartX = null;
    },
    { passive: true }
  );

  /* Keyboard controls — ONLY active while lightbox is open */
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    const isRtl = document.documentElement.dir === "rtl";
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(isRtl ? 1 : -1);
    if (e.key === "ArrowRight") stepLightbox(isRtl ? -1 : 1);
  });

  /* Re-render when language changes */
  window.addEventListener("langchange", () => {
    renderGallery(activeFilter);
    if (lightbox && lightbox.classList.contains("open")) updateLightbox();
  });

  renderGallery("all");
})();
