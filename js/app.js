/* ==========================================================================
   APP — loader, hero entrance, golden particles, parallax, ambient pointer
   aura, 3D card tilt, magnetic buttons, scroll progress + BTT ring, reveal,
   counters, FAQ accordion, responsive before/after with intro sweep, toast
   ========================================================================== */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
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
  const heroMedia = document.querySelector(".hero-media");
  const heroContent = document.querySelector(".hero-content");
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
  setTimeout(finishLoading, 1800);

  /* ---------------------------------------------------------------------
     HERO FLOATING CHAMPAGNE PARTICLES (pauses off-screen & hidden tabs)
     --------------------------------------------------------------------- */
  const particleCanvas = document.getElementById("heroParticles");
  if (particleCanvas && !prefersReducedMotion) {
    const ctx = particleCanvas.getContext("2d");
    if (ctx) {
      let width = 0;
      let height = 0;
      let particles = [];
      let rafId = null;
      let heroVisible = true;
      const pointer = { x: -9999, y: -9999 };

      function createParticles() {
        const count = width < 768 ? 18 : 34;
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.9 + 0.7,
          vx: (Math.random() - 0.5) * 0.24,
          vy: -(Math.random() * 0.35 + 0.12),
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.018 + 0.008,
          warm: Math.random() > 0.22,
        }));
      }

      function resizeCanvas() {
        const rect = particleCanvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width || window.innerWidth;
        height = rect.height || window.innerHeight;
        particleCanvas.width = Math.round(width * dpr);
        particleCanvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createParticles();
      }

      function drawParticles() {
        if (!heroVisible || document.hidden) {
          rafId = null;
          return;
        }
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += p.speed;
          p.x += p.vx + Math.sin(p.phase) * 0.14;
          p.y += p.vy;

          // Subtle cursor breeze
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 14400 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const push = (120 - dist) / 120;
            p.x += (dx / dist) * push * 0.65;
            p.y += (dy / dist) * push * 0.65;
          }

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          const alpha = 0.22 + (Math.sin(p.phase) * 0.5 + 0.5) * 0.52;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.warm
            ? `rgba(244, 216, 140, ${alpha.toFixed(3)})`
            : `rgba(180, 210, 255, ${(alpha * 0.65).toFixed(3)})`;
          ctx.fill();
        }
        rafId = requestAnimationFrame(drawParticles);
      }

      function startParticles() {
        if (!rafId && heroVisible && !document.hidden) {
          rafId = requestAnimationFrame(drawParticles);
        }
      }

      resizeCanvas();
      window.addEventListener("resize", resizeCanvas, { passive: true });
      document.addEventListener("visibilitychange", startParticles);

      if (isFinePointer && hero) {
        hero.addEventListener(
          "pointermove",
          (e) => {
            const rect = particleCanvas.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
          },
          { passive: true }
        );
        hero.addEventListener("pointerleave", () => {
          pointer.x = -9999;
          pointer.y = -9999;
        });
      }

      if ("IntersectionObserver" in window && hero) {
        new IntersectionObserver(
          (entries) => {
            heroVisible = entries[0]?.isIntersecting ?? true;
            if (heroVisible) startParticles();
          },
          { threshold: 0.05 }
        ).observe(hero);
      }
      startParticles();
    }
  }

  /* ---------------------------------------------------------------------
     AMBIENT POINTER AURA (Desktop only, silky smooth lerp)
     --------------------------------------------------------------------- */
  const cursorAura = document.getElementById("cursorAura");
  if (cursorAura && isFinePointer && !prefersReducedMotion) {
    let targetX = -500;
    let targetY = -500;
    let curX = -500;
    let curY = -500;
    let auraRunning = false;

    function tickAura() {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      cursorAura.style.transform = `translate3d(${(curX - 210).toFixed(1)}px, ${(curY - 210).toFixed(1)}px, 0)`;
      if (Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5) {
        requestAnimationFrame(tickAura);
      } else {
        auraRunning = false;
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        cursorAura.classList.add("active");
        if (!auraRunning) {
          auraRunning = true;
          requestAnimationFrame(tickAura);
        }
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => cursorAura.classList.remove("active"));
  }

  /* ---------------------------------------------------------------------
     SCROLL PROGRESS BAR + BACK-TO-TOP RING + HERO PARALLAX
     --------------------------------------------------------------------- */
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const bttRingFill = document.getElementById("bttRingFill");
  const RING_CIRCUMFERENCE = 2 * Math.PI * 22; // ~138.23

  let scrollRafPending = false;
  function onScrollFrame() {
    scrollRafPending = false;
    const y = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    if (backToTop) {
      backToTop.classList.toggle("show", y > 520);
    }
    if (bttRingFill) {
      bttRingFill.style.strokeDashoffset = (RING_CIRCUMFERENCE * (1 - ratio)).toFixed(2);
    }

    // Subtle hero scroll parallax
    if (!prefersReducedMotion && hero && heroMedia && y < hero.offsetHeight * 1.15) {
      heroMedia.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
      if (heroContent) {
        const fade = Math.max(0.2, 1 - y / (hero.offsetHeight * 0.9));
        heroContent.style.transform = `translate3d(0, ${(y * 0.07).toFixed(1)}px, 0)`;
        heroContent.style.opacity = fade.toFixed(3);
      }
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollRafPending) {
        scrollRafPending = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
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
     INTERACTIVE 3D TILT + CURSOR SPOTLIGHT FOR CARDS
     --------------------------------------------------------------------- */
  function bindInteractiveCards(selector, withTilt) {
    if (!isFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(selector).forEach((card) => {
      if (card.dataset.tiltBound === "1") return;
      card.dataset.tiltBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);
        if (withTilt && rect.width && rect.height) {
          const rx = ((y / rect.height) - 0.5) * -6;
          const ry = ((x / rect.width) - 0.5) * 6;
          card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
          card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        }
      });
      card.addEventListener("pointerleave", () => {
        if (withTilt) {
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        }
      });
    });
  }
  window.ARM_bindInteractiveCards = bindInteractiveCards;
  bindInteractiveCards(".service-card", true);
  bindInteractiveCards(".why-item", false);

  /* ---------------------------------------------------------------------
     MAGNETIC PULL ON HERO & FLOATING CTAs
     --------------------------------------------------------------------- */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll(".btn-magnetic, .wa-float").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------------------
     SERVICE CARD QUOTE PRESET
     --------------------------------------------------------------------- */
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
     RESPONSIVE BEFORE / AFTER SLIDER (clip-path + Pointer Events + Intro Sweep)
     --------------------------------------------------------------------- */
  function initBASlider(root) {
    let pct = 50;
    let userInteracted = false;
    let sweepAnimId = null;

    function setPosition(nextPct) {
      pct = Math.max(2, Math.min(98, nextPct));
      root.style.setProperty("--ba-pos", pct.toFixed(2) + "%");
      root.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    function cancelSweep() {
      userInteracted = true;
      if (sweepAnimId) {
        cancelAnimationFrame(sweepAnimId);
        sweepAnimId = null;
      }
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
      cancelSweep();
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

    root.addEventListener("keydown", (e) => {
      cancelSweep();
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

    // Subtle one-time sweep preview when scrolling into view so interactivity is unmistakable
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries, obs) => {
          if (!entries[0]?.isIntersecting || userInteracted) return;
          obs.unobserve(root);
          const duration = 1400;
          const start = performance.now();
          function sweep(now) {
            if (userInteracted) return;
            const p = Math.min((now - start) / duration, 1);
            const wave = Math.sin(p * Math.PI * 2) * 12 * (1 - p * 0.25);
            setPosition(50 + wave);
            if (p < 1) sweepAnimId = requestAnimationFrame(sweep);
            else {
              setPosition(50);
              sweepAnimId = null;
            }
          }
          sweepAnimId = requestAnimationFrame(sweep);
        },
        { threshold: 0.45 }
      ).observe(root);
    }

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
      if (id === "#main-content") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      scrollToHash(id);
    });
  });
})();
