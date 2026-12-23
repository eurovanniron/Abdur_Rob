/* ==========================================================================
   PROJECTS — data, grid render, filter, full-screen modal
   Edit the PROJECTS array below to add / change / remove projects.
   Each translatable field is an { en, ar, bn } object — add all three.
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
     PROJECT DATA
     category must be one of: residential, commercial, interior, mep, renovation
     images[0] is used as the card cover; all verified existing assets appear in modal.
     --------------------------------------------------------------------- */
  const PROJECTS = [
    {
      id: 1,
      title: { en: "Modern Residence", ar: "منزل عصري", bn: "আধুনিক বাসভবন" },
      type: { en: "Residential", ar: "سكني", bn: "আবাসিক" },
      category: "residential",
      quoteType: "residential",
      quoteService: "interior",
      location: "Al Madaya, Jazan",
      duration: { en: "6 weeks", ar: "6 أسابيع", bn: "৬ সপ্তাহ" },
      area: "320 m²",
      services: {
        en: ["Interior Development", "Electrical", "Plumbing"],
        ar: ["تطوير الديكور الداخلي", "كهرباء", "سباكة"],
        bn: ["ইন্টেরিয়র ডেভেলপমেন্ট", "ইলেকট্রিক্যাল", "প্লাম্বিং"],
      },
      description: {
        en: "Complete interior refresh and MEP upgrade for a family home, covering new wiring, updated plumbing lines and a full interior finish including false ceiling and lighting design.",
        ar: "تجديد داخلي كامل وترقية الأعمال الكهروميكانيكية لمنزل عائلي، يشمل تمديدات كهربائية جديدة، تحديث خطوط السباكة، وتشطيب داخلي كامل بما في ذلك الأسقف المستعارة وتصميم الإضاءة.",
        bn: "একটি পারিবারিক বাসার জন্য সম্পূর্ণ ইন্টেরিয়র রিফ্রেশ ও এমইপি আপগ্রেড, যার মধ্যে রয়েছে নতুন ওয়্যারিং, আপডেটেড প্লাম্বিং লাইন এবং ফলস সিলিং ও লাইটিং ডিজাইনসহ সম্পূর্ণ ইন্টেরিয়র ফিনিশিং।",
      },
      images: ["assets/images/project-01.jpg", "assets/images/project-10.jpg"],
    },
    {
      id: 2,
      title: { en: "Riverside Restaurant Fit-Out", ar: "تجهيز مطعم ريفرسايد", bn: "রিভারসাইড রেস্টুরেন্ট ফিট-আউট" },
      type: { en: "Restaurant", ar: "مطعم", bn: "রেস্টুরেন্ট" },
      category: "commercial",
      quoteType: "restaurant",
      quoteService: "multiple",
      location: "Jazan City",
      duration: { en: "8 weeks", ar: "8 أسابيع", bn: "৮ সপ্তাহ" },
      area: "480 m²",
      services: {
        en: ["Interior", "Electrical", "Fire Alarm"],
        ar: ["ديكور داخلي", "كهرباء", "إنذار حريق"],
        bn: ["ইন্টেরিয়র", "ইলেকট্রিক্যাল", "ফায়ার অ্যালার্ম"],
      },
      description: {
        en: "Kitchen and dining area fit-out with electrical distribution and a fire alarm system, finished with a warm, modern interior identity.",
        ar: "تجهيز المطبخ ومنطقة تناول الطعام بتوزيع كهربائي ونظام إنذار حريق، مع تشطيب بهوية داخلية عصرية ودافئة.",
        bn: "ইলেকট্রিক্যাল ডিস্ট্রিবিউশন ও ফায়ার অ্যালার্ম সিস্টেমসহ কিচেন ও ডাইনিং এরিয়ার ফিট-আউট, একটি উষ্ণ ও আধুনিক ইন্টেরিয়র পরিচয় নিয়ে সম্পন্ন।",
      },
      images: ["assets/images/project-02.jpg", "assets/images/gallery/electrical-01.jpg"],
    },
    {
      id: 3,
      title: { en: "Corporate Office Renovation", ar: "تجديد مكتب شركة", bn: "কর্পোরেট অফিস রেনোভেশন" },
      type: { en: "Office", ar: "مكتب", bn: "অফিস" },
      category: "commercial",
      quoteType: "office",
      quoteService: "ups",
      location: "Abu Arish, Jazan",
      duration: { en: "5 weeks", ar: "5 أسابيع", bn: "৫ সপ্তাহ" },
      area: "600 m²",
      services: {
        en: ["Renovation", "Electrical", "UPS / IPS"],
        ar: ["ترميم", "كهرباء", "UPS / IPS"],
        bn: ["রেনোভেশন", "ইলেকট্রিক্যাল", "ইউপিএস / আইপিএস"],
      },
      description: {
        en: "Office-wide renovation including partitioning, DB upgrades, structured wiring coverage and a backup power (UPS) setup for uninterrupted operations.",
        ar: "تجديد شامل للمكتب يشمل التقسيمات، ترقية لوحات التوزيع، تمديدات منظمة، ونظام طاقة احتياطي (UPS) لضمان استمرارية العمل.",
        bn: "পার্টিশনিং, ডিবি আপগ্রেড, সুসংগঠিত ওয়্যারিং এবং নিরবচ্ছিন্ন কার্যক্রমের জন্য ব্যাকআপ পাওয়ার (ইউপিএস) সেটআপসহ সম্পূর্ণ অফিস রেনোভেশন।",
      },
      images: ["assets/images/project-03.jpg", "assets/images/gallery/electrical-02.jpg"],
    },
    {
      id: 4,
      title: { en: "Villa Full Renovation", ar: "ترميم فيلا كامل", bn: "ভিলা সম্পূর্ণ রেনোভেশন" },
      type: { en: "Residential", ar: "سكني", bn: "আবাসিক" },
      category: "renovation",
      quoteType: "residential",
      quoteService: "renovation",
      location: "Al Madaya, Jazan",
      duration: { en: "10 weeks", ar: "10 أسابيع", bn: "১০ সপ্তাহ" },
      area: "540 m²",
      services: {
        en: ["Renovation", "Plumbing", "Interior"],
        ar: ["ترميم", "سباكة", "ديكور داخلي"],
        bn: ["রেনোভেশন", "প্লাম্বিং", "ইন্টেরিয়র"],
      },
      description: {
        en: "Ground-up villa renovation covering plumbing replacement, structural finishing and a complete interior redesign across all rooms.",
        ar: "ترميم شامل لفيلا من الأساس يشمل استبدال السباكة، التشطيبات الإنشائية وإعادة تصميم داخلي كامل لجميع الغرف.",
        bn: "ভিলার সম্পূর্ণ রেনোভেশন, যার মধ্যে রয়েছে প্লাম্বিং প্রতিস্থাপন, স্ট্রাকচারাল ফিনিশিং এবং সব রুমে সম্পূর্ণ ইন্টেরিয়র রিডিজাইন।",
      },
      images: ["assets/images/project-04.jpg", "assets/images/gallery/renovation-01.jpg"],
    },
    {
      id: 5,
      title: { en: "Retail Shop Interior", ar: "ديكور داخلي لمحل تجاري", bn: "রিটেইল শপ ইন্টেরিয়র" },
      type: { en: "Shop", ar: "محل", bn: "দোকান" },
      category: "interior",
      quoteType: "shop",
      quoteService: "home-decoration",
      location: "Sabya, Jazan",
      duration: { en: "3 weeks", ar: "3 أسابيع", bn: "৩ সপ্তাহ" },
      area: "140 m²",
      services: {
        en: ["Interior", "Decoration", "Electrical"],
        ar: ["ديكور داخلي", "تزيين", "كهرباء"],
        bn: ["ইন্টেরিয়র", "ডেকোরেশন", "ইলেকট্রিক্যাল"],
      },
      description: {
        en: "Compact retail interior with custom lighting, decorative wall finishes and a fresh electrical layout designed around the shop's display needs.",
        ar: "ديكور داخلي مدمج لمحل تجاري مع إضاءة مخصصة، تشطيبات جدارية ديكورية، وتخطيط كهربائي جديد مصمم وفقًا لاحتياجات عرض المحل.",
        bn: "কাস্টম লাইটিং, ডেকোরেটিভ ওয়াল ফিনিশ এবং দোকানের ডিসপ্লে প্রয়োজন অনুযায়ী নতুন ইলেকট্রিক্যাল লেআউটসহ কমপ্যাক্ট রিটেইল ইন্টেরিয়র।",
      },
      images: ["assets/images/project-05.jpg", "assets/images/project-09.jpg"],
    },
    {
      id: 6,
      title: { en: "Hotel Suite MEP Upgrade", ar: "ترقية الأعمال الكهروميكانيكية لجناح فندقي", bn: "হোটেল স্যুট এমইপি আপগ্রেড" },
      type: { en: "Hotel", ar: "فندق", bn: "হোটেল" },
      category: "mep",
      quoteType: "hotel",
      quoteService: "plumbing",
      location: "Jazan City",
      duration: { en: "4 weeks", ar: "4 أسابيع", bn: "৪ সপ্তাহ" },
      area: "260 m²",
      services: {
        en: ["Electrical", "Plumbing"],
        ar: ["كهرباء", "سباكة"],
        bn: ["ইলেকট্রিক্যাল", "প্লাম্বিং"],
      },
      description: {
        en: "Full MEP upgrade across a block of hotel suites — refreshed plumbing lines and an updated electrical circuit for guest comfort and safety.",
        ar: "ترقية كاملة للأعمال الكهروميكانيكية في مجموعة من الأجنحة الفندقية — خطوط سباكة محدثة ودائرة كهربائية محدثة لراحة وسلامة النزلاء.",
        bn: "একটি ব্লকের হোটেল স্যুটে সম্পূর্ণ এমইপি আপগ্রেড — রিফ্রেশড প্লাম্বিং লাইন এবং অতিথিদের আরাম ও নিরাপত্তার জন্য আপডেটেড ইলেকট্রিক্যাল সার্কিট।",
      },
      images: ["assets/images/project-06.jpg", "assets/images/gallery/plumbing-01.jpg"],
    },
    {
      id: 7,
      title: { en: "Industrial Facility Maintenance", ar: "صيانة منشأة صناعية", bn: "ইন্ডাস্ট্রিয়াল ফ্যাসিলিটি মেইনটেন্যান্স" },
      type: { en: "Industrial", ar: "صناعي", bn: "শিল্প" },
      category: "mep",
      quoteType: "industrial",
      quoteService: "electrical",
      location: "Jazan Industrial Zone",
      duration: { en: "Ongoing", ar: "مستمر", bn: "চলমান" },
      area: "1,200 m²",
      services: {
        en: ["Electrical", "DB Maintenance", "Troubleshooting"],
        ar: ["كهرباء", "صيانة لوحات التوزيع", "إصلاح الأعطال"],
        bn: ["ইলেকট্রিক্যাল", "ডিবি মেইনটেন্যান্স", "ট্রাবলশুটিং"],
      },
      description: {
        en: "Scheduled technical maintenance and electrical troubleshooting across the site's power distribution network and heavy equipment lines.",
        ar: "صيانة فنية مجدولة وإصلاح أعطال كهربائية لشبكة التوزيع الكهربائي وخطوط المعدات في الموقع.",
        bn: "স্থাপনার পাওয়ার ডিস্ট্রিবিউশন নেটওয়ার্ক এবং ইকুইপমেন্ট লাইনের জন্য নির্ধারিত টেকনিক্যাল মেইনটেন্যান্স ও ইলেকট্রিক্যাল ট্রাবলশুটিং।",
      },
      images: ["assets/images/project-07.jpg", "assets/images/gallery/mechanical-01.jpg"],
    },
    {
      id: 8,
      title: { en: "Apartment Interior Upgrade", ar: "ترقية ديكور داخلي لشقة", bn: "অ্যাপার্টমেন্ট ইন্টেরিয়র আপগ্রেড" },
      type: { en: "Residential", ar: "سكني", bn: "আবাসিক" },
      category: "interior",
      quoteType: "residential",
      quoteService: "civil",
      location: "Al Madaya, Jazan",
      duration: { en: "4 weeks", ar: "4 أسابيع", bn: "৪ সপ্তাহ" },
      area: "180 m²",
      services: {
        en: ["Interior", "Home Decoration", "Civil Work"],
        ar: ["ديكور داخلي", "ديكور منزلي", "أعمال مدنية"],
        bn: ["ইন্টেরিয়র", "হোম ডেকোরেশন", "সিভিল ওয়ার্ক"],
      },
      description: {
        en: "A tailored interior upgrade covering flooring, tiling, false ceiling and decorative lighting to modernise a family apartment.",
        ar: "ترقية داخلية مخصصة تشمل الأرضيات، البلاط، الأسقف المستعارة والإضاءة الديكورية لتحديث شقة عائلية.",
        bn: "একটি পারিবারিক অ্যাপার্টমেন্ট আধুনিকীকরণের জন্য ফ্লোরিং, টাইলিং, ফলস সিলিং ও ডেকোরেটিভ লাইটিংসহ একটি কাস্টমাইজড ইন্টেরিয়র আপগ্রেড।",
      },
      images: ["assets/images/project-08.jpg", "assets/images/gallery/interior-01.jpg"],
    },
  ];

  const grid = document.getElementById("projectsGrid");
  const filterBar = document.getElementById("projectFilters");
  if (!grid) return;

  let activeFilter = "all";

  /* ---- Render grid ---- */
  function renderGrid() {
    grid.innerHTML = PROJECTS.map(
      (p, i) => `
      <article class="project-card reveal${activeFilter !== "all" && p.category !== activeFilter ? " hidden-card" : ""}" data-category="${p.category}" data-id="${p.id}" tabindex="0" role="button" aria-label="${t("projectsSection.viewProject")} — ${tr(p.title)}">
        <img src="${p.images[0]}" alt="${tr(p.title)} — ${tr(p.type)} ${p.location}" loading="lazy" decoding="async">
        <div class="project-overlay"></div>
        <span class="project-num">${String(i + 1).padStart(2, "0")}</span>
        <div class="project-info">
          <span class="project-type">${tr(p.type)} &middot; ${p.location}</span>
          <h3>${tr(p.title)}</h3>
          <p class="project-loc">${tr(p.services).slice(0, 2).join(" · ")}</p>
          <span class="project-view">${t("projectsSection.viewProject")}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </span>
        </div>
      </article>`
    ).join("");
    window.ARM_bindInteractiveCards?.("#projectsGrid .project-card", true);
  }
  renderGrid();

  /* ---- Filtering ---- */
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      activeFilter = btn.dataset.filter;
      let visibleIdx = 0;
      grid.querySelectorAll(".project-card").forEach((card) => {
        const match = activeFilter === "all" || card.dataset.category === activeFilter;
        card.classList.toggle("hidden-card", !match);
        card.classList.remove("pop-in");
        if (match) {
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(visibleIdx * 55, 280)}ms`;
          card.classList.add("pop-in");
          visibleIdx++;
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     MODAL
     --------------------------------------------------------------------- */
  const modal = document.getElementById("projectModal");
  const modalGallery = document.getElementById("modalGallery");
  const modalDots = document.getElementById("modalDots");
  const modalCounter = document.getElementById("modalCounter");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalClose");
  let activeProject = null;
  let activeImgIndex = 0;
  let lastTrigger = null;

  function openModal(id, triggerEl) {
    const p = PROJECTS.find((proj) => proj.id === Number(id));
    if (!p || !modal) return;
    lastTrigger = triggerEl || document.activeElement;
    activeProject = p;
    activeImgIndex = 0;
    renderModal();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function renderModal() {
    const p = activeProject;
    if (!p) return;

    modalGallery.classList.toggle("single-image", p.images.length <= 1);
    modalGallery.querySelector("img")?.remove();

    const img = document.createElement("img");
    img.src = p.images[activeImgIndex];
    img.alt = `${tr(p.title)} (${activeImgIndex + 1}/${p.images.length})`;
    img.decoding = "async";
    img.addEventListener("error", () => {
      if (img.src !== p.images[0]) img.src = p.images[0];
    });
    modalGallery.prepend(img);

    if (modalCounter) {
      modalCounter.textContent = `${activeImgIndex + 1} / ${p.images.length}`;
    }

    modalDots.innerHTML = p.images
      .map(
        (_, i) =>
          `<button type="button" class="${i === activeImgIndex ? "active" : ""}" data-i="${i}" aria-label="${tr(p.title)} ${i + 1}"></button>`
      )
      .join("");

    modalBody.innerHTML = `
      <span class="project-type">${tr(p.type)} &middot; ${p.location}</span>
      <h2>${tr(p.title)}</h2>
      <div class="modal-meta">
        <div><span>${t("modal.type")}</span><strong>${tr(p.type)}</strong></div>
        <div><span>${t("modal.location")}</span><strong>${p.location}</strong></div>
        <div><span>${t("modal.duration")}</span><strong>${tr(p.duration)}</strong></div>
        <div><span>${t("modal.area")}</span><strong dir="ltr">${p.area}</strong></div>
      </div>
      <p class="desc">${tr(p.description)}</p>
      <div class="modal-services">${tr(p.services).map((s) => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="modal-cta-row">
        <button type="button" class="btn btn-primary btn-sm" id="modalQuoteBtn">${t("modal.requestSimilar")}</button>
        <a href="https://wa.me/${(window.ARM_CONFIG && window.ARM_CONFIG.whatsappNumber) || "966538880914"}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${t("hero.btnWhatsapp")}</a>
      </div>
    `;

    const quoteBtn = modalBody.querySelector("#modalQuoteBtn");
    quoteBtn?.addEventListener("click", () => {
      const proj = activeProject;
      closeModal(false);
      window.dispatchEvent(
        new CustomEvent("arm:prefill-quote", {
          detail: {
            projectType: proj.quoteType,
            service: proj.quoteService,
          },
        })
      );
      window.ARM_scrollToHash?.("#quote");
    });
  }

  function closeModal(restoreFocus = true) {
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (restoreFocus && lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function nextImage(dir) {
    if (!activeProject || activeProject.images.length <= 1) return;
    const len = activeProject.images.length;
    activeImgIndex = (activeImgIndex + dir + len) % len;
    renderModal();
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) openModal(card.dataset.id, card);
  });
  grid.addEventListener("keydown", (e) => {
    const card = e.target.closest(".project-card");
    if ((e.key === "Enter" || e.key === " ") && card) {
      e.preventDefault();
      openModal(card.dataset.id, card);
    }
  });

  modalCloseBtn?.addEventListener("click", () => closeModal(true));
  document.getElementById("modalPrev")?.addEventListener("click", () => nextImage(-1));
  document.getElementById("modalNext")?.addEventListener("click", () => nextImage(1));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(true);
  });
  modalDots?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-i]");
    if (btn) {
      activeImgIndex = Number(btn.dataset.i);
      renderModal();
    }
  });

  /* Swipe support inside modal gallery */
  let modalTouchX = null;
  modalGallery?.addEventListener("touchstart", (e) => (modalTouchX = e.touches[0].clientX), { passive: true });
  modalGallery?.addEventListener(
    "touchend",
    (e) => {
      if (modalTouchX === null) return;
      const dx = e.changedTouches[0].clientX - modalTouchX;
      if (Math.abs(dx) > 40) nextImage(dx < 0 ? 1 : -1);
      modalTouchX = null;
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (!modal || !modal.classList.contains("open")) return;
    const isRtl = document.documentElement.dir === "rtl";
    if (e.key === "Escape") closeModal(true);
    if (e.key === "ArrowLeft") nextImage(isRtl ? 1 : -1);
    if (e.key === "ArrowRight") nextImage(isRtl ? -1 : 1);
  });

  /* ---- Re-render in the new language when it changes ---- */
  window.addEventListener("langchange", () => {
    renderGrid();
    if (window.ARR_reobserve) window.ARR_reobserve();
    if (modal && modal.classList.contains("open") && activeProject) renderModal();
  });
})();
