/* ==========================================================================
   APP — loader, hero entrance, scroll progress, scroll reveal, counters,
   FAQ accordion, responsive before/after slider, service presets, copy toast,
   back-to-top, smooth scrolling, footer year
   ========================================================================== */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t = (key) => (window.ARM_i18n && window.ARM_i18n.t(key)) || key;

  /* ---------------------------------------------------------------------
     TOAST UTILITY
     --------------------------------------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }
  window.ARM_toast = showToast;

  /* ---------------------------------------------------------------------
     CLIPBOARD HELPER
     --------------------------------------------------------------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("Copy failed"));
      } catch (err) {
        reject(err);
      }
    });
  }
  window.ARM_copyText = copyText;

  document.querySelectorAll(".copy-chip[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.copy;
      if (!val) return;
      copyText(val)
        .then(() => showToast(`${t("toast.copied")}: ${val}`))
        .catch(() => showToast(val));
    });
  });

  /* ---------------------------------------------------------------------
     LOADING SCREEN & HERO REVEAL
     --------------------------------------------------------------------- */
  const loader = document.getElementById("loader");
  const hero = document.getElementById("home");
  const heroImg = document.querySelector(".hero-media img");
  const heroOverlay = document.querySelector(".hero-overlay");
  let loadedDone = false;

  function revealHeroMedia() {
    if (heroImg) heroImg.classList.add("loaded");
    if (heroOverlay) heroOverlay.classList.add("loaded");
  }

  function finishLoading() {
    if (loadedDone) return;
    loadedDone = true;
    revealHeroMedia();
    if (loader) loader.classList.add("hidden");
    if (hero) hero.classList.add("play");
  }

  const startMs = performance.now();
  const minDelay = prefersReducedMotion ? 0 : 350;

  function scheduleFinish() {
    const elapsed = performance.now() - startMs;
    const wait = Math.max(0, minDelay - elapsed);
    setTimeout(finishLoading, wait);
  }

  if (heroImg && heroImg.complete) {
    scheduleFinish();
  } else if (heroImg) {
    heroImg.addEventListener("load", scheduleFinish, { once: true });
    heroImg.addEventListener("error", scheduleFinish, { once: true });
  }
  window.addEventListener("load", scheduleFinish, { once: true });
  // Hard fallback so slow networks never trap the visitor on the loader
  setTimeout(finishLoading, 1800);

  /* ---------------------------------------------------------------------
     TOP SCROLL PROGRESS BAR
     --------------------------------------------------------------------- */
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    let rafPending = false;
    const updateProgress = () => {
      rafPending = false;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  /* ---------------------------------------------------------------------
     SCROLL REVEAL — IntersectionObserver (reusable, no observer leak)
     --------------------------------------------------------------------- */
  let revealObserver = null;

  function setupReveal() {
    const targets = document.querySelectorAll(".reveal:not(.in-view)");
    if (!targets.length) return;
    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );
    }
    targets.forEach((el) => revealObserver.observe(el));
  }
  setupReveal();
  window.ARR_reobserve = setupReveal;
  window.addEventListener("load", setupReveal);

  /* ---------------------------------------------------------------------
     ANIMATED STAT COUNTERS
     --------------------------------------------------------------------- */
  const counters = document.querySelectorAll("[data-counter]");

  function animateCounter(el) {
    const target = parseInt(el.dataset.counter, 10);
    if (isNaN(target)) return;
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    el.closest(".stat-num")?.classList.add("counting");
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = String(target);
    }
    requestAnimationFrame(tick);
  }

  if (counters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ---------------------------------------------------------------------
     PROCESS LINE FILL
     --------------------------------------------------------------------- */
  const processTrack = document.getElementById("processTrack");
  const processFill = document.getElementById("processLineFill");
  if (processTrack && "IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (processFill) processFill.style.width = "92%";
            processTrack.querySelectorAll(".process-step").forEach((step, i) => {
              setTimeout(() => step.classList.add("active"), prefersReducedMotion ? 0 : i * 140);
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    ).observe(processTrack);
  }

  /* ---------------------------------------------------------------------
     SERVICE CARD CURSOR GLOW & QUOTE PRESET
     --------------------------------------------------------------------- */
  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll("[data-service-preset]").forEach((link) => {
    link.addEventListener("click", () => {
      window.dispatchEvent(
        new CustomEvent("arm:prefill-quote", {
          detail: { service: link.dataset.servicePreset },
        })
      );
    });
  });

  /* ---------------------------------------------------------------------
     FAQ ACCORDION (recalculates height on language switch & resize)
     --------------------------------------------------------------------- */
  function syncOpenFaqHeights() {
    document.querySelectorAll(".faq-item.open .faq-a").forEach((panel) => {
      panel.style.maxHeight = panel.scrollHeight + "px";
    });
  }

  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove("open");
          openItem.querySelector(".faq-a").style.maxHeight = null;
          openItem.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        }
      });
      if (isOpen) {
        item.classList.remove("open");
        a.style.maxHeight = null;
        q.setAttribute("aria-expanded", "false");
      } else {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  window.addEventListener("langchange", syncOpenFaqHeights);
  window.addEventListener("resize", syncOpenFaqHeights);

  /* ---------------------------------------------------------------------
     RESPONSIVE BEFORE / AFTER SLIDER (clip-path + Pointer Events + Keyboard)
     --------------------------------------------------------------------- */
  function initBASlider(root) {
    let pct = 50;

    function setPosition(nextPct) {
      pct = Math.max(2, Math.min(98, nextPct));
      root.style.setProperty("--ba-pos", pct.toFixed(2) + "%");
      root.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    function updateFromClientX(clientX) {
      const rect = root.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = ((clientX - rect.left) / rect.width) * 100;
      setPosition(ratio);
    }

    let dragging = false;

    root.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      root.classList.add("dragging");
      try {
        root.setPointerCapture(e.pointerId);
      } catch (err) {}
      updateFromClientX(e.clientX);
    });

    root.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      root.classList.remove("dragging");
      try {
        root.releasePointerCapture(e.pointerId);
      } catch (err) {}
    }

    root.addEventListener("pointerup", endDrag);
    root.addEventListener("pointercancel", endDrag);

    // Keyboard accessibility for comparison slider
    root.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 10 : 5;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPosition(pct - step);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setPosition(pct + step);
      } else if (e.key === "Home") {
        e.preventDefault();
        setPosition(2);
      } else if (e.key === "End") {
        e.preventDefault();
        setPosition(98);
      }
    });

    setPosition(50);
  }
  document.querySelectorAll(".ba-slider").forEach(initBASlider);

  /* Before/after set tabs */
  const baSets = {
    1: { before: "assets/images/before-01.jpg", after: "assets/images/after-01.jpg" },
    2: { before: "assets/images/before-02.jpg", after: "assets/images/after-02.jpg" },
  };
  document.querySelectorAll(".ba-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".ba-tab").forEach((tBtn) => {
        const active = tBtn === tab;
        tBtn.classList.toggle("active", active);
        tBtn.setAttribute("aria-pressed", String(active));
      });
      const set = baSets[tab.dataset.set];
      const slider = document.getElementById("baSlider");
      if (!set || !slider) return;
      slider.querySelector(".ba-before").src = set.before;
      slider.querySelector(".ba-after").src = set.after;
      slider.style.setProperty("--ba-pos", "50%");
      slider.setAttribute("aria-valuenow", "50");
    });
  });

  /* ---------------------------------------------------------------------
     BACK TO TOP
     --------------------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener(
      "scroll",
      () => backToTop.classList.toggle("show", window.scrollY > 600),
      { passive: true }
    );
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------------------------------------------------------------
     FOOTER YEAR
     --------------------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------------------
     SMOOTH ANCHOR SCROLL (accounts for fixed navbar height)
     --------------------------------------------------------------------- */
  function scrollToHash(id) {
    if (!id || id.length < 2) return;
    if (id === "#home") {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      return;
    }
    const target = document.querySelector(id);
    if (!target) return;
    const navH = document.getElementById("navbar")?.offsetHeight || 84;
    const top = target.getBoundingClientRect().top + window.scrollY - navH + 1;
    window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }
  window.ARM_scrollToHash = scrollToHash;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id.length < 2) return;
      if (id === "#main-content") return; // preserve skip-link native focus jump
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      scrollToHash(id);
    });
  });
})();
