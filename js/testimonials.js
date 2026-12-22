/* ==========================================================================
   TESTIMONIALS — trilingual sample/demo data and RTL-aware accessible slider
   IMPORTANT: These are placeholder reviews for demonstration only.
   Replace with verified client testimonials before publishing.
   ========================================================================== */
(function () {
  "use strict";

  function lang() {
    return (window.ARM_i18n && window.ARM_i18n.getLang()) || "en";
  }
  function tr(obj) {
    return obj[lang()] || obj.en;
  }

  const TESTIMONIALS = [
    {
      name: { en: "Mohammed Al-Qahtani", ar: "محمد القحطاني", bn: "মোহাম্মদ আল-কাহতানি" },
      role: { en: "Homeowner, Al Madaya", ar: "مالك منزل، المدية", bn: "বাড়ির মালিক, আল মাদায়া" },
      project: { en: "Villa Renovation", ar: "ترميم فيلا", bn: "ভিলা রেনোভেশন" },
      rating: 5,
      text: {
        en: "Abdur Rob handled our villa renovation from start to finish. Every stage of the electrical and plumbing work was explained clearly before it began, and the finish looks excellent.",
        ar: "تولى عبدالرب ترميم فيلتنا من البداية حتى النهاية. تم توضيح كل مرحلة من أعمال الكهرباء والسباكة قبل البدء، والتشطيب النهائي ممتاز للغاية.",
        bn: "আব্দুর রব আমাদের ভিলার রেনোভেশন শুরু থেকে শেষ পর্যন্ত সামলেছেন। ইলেকট্রিক্যাল ও প্লাম্বিং কাজের প্রতিটি ধাপ শুরু করার আগেই পরিষ্কারভাবে বুঝিয়ে দিয়েছেন এবং ফিনিশিং চমৎকার হয়েছে।",
      },
    },
    {
      name: { en: "Fahad Hakami", ar: "فهد حكمي", bn: "ফাহাদ হাকামি" },
      role: { en: "Restaurant Owner, Jazan City", ar: "صاحب مطعم، مدينة جازان", bn: "রেস্টুরেন্ট মালিক, জাজান সিটি" },
      project: { en: "Restaurant Interior Fit-Out", ar: "تجهيز ديكور مطعم", bn: "রেস্টুরেন্ট ইন্টেরিয়র ফিট-আউট" },
      rating: 5,
      text: {
        en: "Our kitchen setup and dining interior were completed on schedule. Clear communication about cost and timing made the whole process easy to plan around.",
        ar: "تم إنجاز تجهيز المطبخ والديكور الداخلي لصالة الطعام في الموعد المحدد. التواصل الواضح حول التكلفة والوقت سهّل علينا التخطيط لكل خطوة.",
        bn: "আমাদের কিচেন সেটআপ এবং ডাইনিং ইন্টেরিয়র নির্ধারিত সময়েই শেষ হয়েছে। খরচ ও সময় নিয়ে স্পষ্ট যোগাযোগ পুরো প্রক্রিয়াটি সহজ করে তুলেছে।",
      },
    },
    {
      name: { en: "Sara Abdullah", ar: "سارة عبدالله", bn: "সারা আবদুল্লাহ" },
      role: { en: "Office Manager, Abu Arish", ar: "مديرة مكتب، أبو عريش", bn: "অফিস ম্যানেজার, আবু আরিশ" },
      project: { en: "Office Renovation", ar: "تجديد مكتب", bn: "অফিস রেনোভেশন" },
      rating: 5,
      text: {
        en: "The UPS and electrical upgrade for our office was handled with real attention to detail. It's clear this comes from decades of hands-on experience.",
        ar: "تم تنفيذ ترقية الكهرباء ونظام UPS لمكتبنا باهتمام كبير بالتفاصيل. من الواضح أن هذا الإتقان نابع من عقود من الخبرة العملية.",
        bn: "আমাদের অফিসের ইউপিএস ও ইলেকট্রিক্যাল আপগ্রেডের কাজ অত্যন্ত যত্ন ও সূক্ষ্মতার সাথে সম্পন্ন হয়েছে। বোঝা যায় এটি কয়েক দশকের বাস্তব অভিজ্ঞতার ফল।",
      },
    },
    {
      name: { en: "Ibrahim Zaila", ar: "إبراهيم زيلع", bn: "ইব্রাহিম জাইলা" },
      role: { en: "Shop Owner, Sabya", ar: "صاحب محل، صبيا", bn: "দোকান মালিক, সাবিয়া" },
      project: { en: "Retail Interior", ar: "ديكور محل تجاري", bn: "রিটেইল ইন্টেরিয়র" },
      rating: 5,
      text: {
        en: "A small shop project, but treated with the same care as a large one. The lighting and interior finishing gave the space a completely new feel.",
        ar: "كان مشروع محل صغير، لكنه حظي بنفس الاهتمام الذي يُعطى للمشاريع الكبيرة. الإضاءة والتشطيب الداخلي منحا المكان طابعًا جديدًا بالكامل.",
        bn: "এটি একটি ছোট দোকানের প্রজেক্ট ছিল, তবুও বড় প্রজেক্টের মতোই যত্ন নিয়ে কাজ করা হয়েছে। লাইটিং ও ইন্টেরিয়র ফিনিশিং দোকানটিকে সম্পূর্ণ নতুন রূপ দিয়েছে।",
      },
    },
  ];

  const track = document.getElementById("testiTrack");
  const dotsWrap = document.getElementById("testiDots");
  const section = document.getElementById("reviews");
  if (!track || !dotsWrap) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let autoTimer = null;
  let inView = false;

  function starSVG() {
    return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.9L5.7 21l1.7-7L2 9.2l7.1-.6L12 2z"/></svg>`;
  }

  function render() {
    track.innerHTML = TESTIMONIALS.map(
      (item) => `
      <div class="testi-slide">
        <div class="testi-card">
          <div class="testi-quote" aria-hidden="true">&ldquo;</div>
          <div class="testi-stars" aria-label="${item.rating} / 5">${starSVG().repeat(item.rating)}</div>
          <p class="testi-text">${tr(item.text)}</p>
          <div class="testi-name">${tr(item.name)}</div>
          <div class="testi-role">${tr(item.role)} &middot; ${tr(item.project)}</div>
        </div>
      </div>`
    ).join("");

    dotsWrap.innerHTML = TESTIMONIALS.map(
      (item, i) =>
        `<button type="button" data-i="${i}" class="${i === current ? "active" : ""}" aria-label="${tr(item.name)}" aria-current="${i === current ? "true" : "false"}"></button>`
    ).join("");

    applyTransform();
  }

  function applyTransform() {
    const isRtl = document.documentElement.dir === "rtl";
    const offset = isRtl ? current * 100 : -current * 100;
    track.style.transform = `translateX(${offset}%)`;
    dotsWrap.querySelectorAll("button").forEach((btn, idx) => {
      const active = idx === current;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-current", String(active));
    });
  }

  function goTo(i) {
    current = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
    applyTransform();
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function startAuto() {
    stopAuto();
    if (prefersReducedMotion || !inView) return;
    autoTimer = setInterval(() => goTo(current + 1), 6000);
  }

  document.getElementById("testiPrev")?.addEventListener("click", () => {
    goTo(current - 1);
    startAuto();
  });
  document.getElementById("testiNext")?.addEventListener("click", () => {
    goTo(current + 1);
    startAuto();
  });

  dotsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-i]");
    if (!btn) return;
    goTo(Number(btn.dataset.i));
    startAuto();
  });

  /* Pause autoplay on hover or keyboard focus */
  section?.addEventListener("mouseenter", stopAuto);
  section?.addEventListener("mouseleave", startAuto);
  section?.addEventListener("focusin", stopAuto);
  section?.addEventListener("focusout", startAuto);

  /* Pause autoplay when off-screen */
  if ("IntersectionObserver" in window && section) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          inView = e.isIntersecting;
          inView ? startAuto() : stopAuto();
        });
      },
      { threshold: 0.3 }
    ).observe(section);
  } else {
    inView = true;
    startAuto();
  }

  /* RTL-aware swipe support */
  let touchStartX = null;
  track.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX), { passive: true });
  track.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        const isRtl = document.documentElement.dir === "rtl";
        const delta = dx < 0 ? 1 : -1;
        goTo(current + (isRtl ? -delta : delta));
      }
      touchStartX = null;
      startAuto();
    },
    { passive: true }
  );

  window.addEventListener("langchange", render);
  render();
})();
