/* ==========================================================================
   NAVIGATION — navbar scroll state, mobile menu, active section highlight
   ========================================================================== */
(function () {
  "use strict";

  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll("a[href^='#']") : [];
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = document.querySelectorAll("main section[id]");

  /* ---- Navbar background on scroll ---- */
  function onScroll() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    }
    if (window.scrollY < 120) {
      setActiveNav("home");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu open / close with focus management ---- */
  function openMenu() {
    if (!mobileMenu || !hamburger) return;
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    hamburger.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    mobileMenuClose?.focus();
  }

  function closeMenu(restoreFocus) {
    if (!mobileMenu || !hamburger) return;
    if (!mobileMenu.classList.contains("open")) return;
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restoreFocus) hamburger.focus();
  }

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      mobileMenu?.classList.contains("open") ? closeMenu(true) : openMenu();
    });
  }
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", () => closeMenu(true));
  }
  mobileLinks.forEach((a) => a.addEventListener("click", () => closeMenu(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu?.classList.contains("open")) {
      closeMenu(true);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024 && mobileMenu?.classList.contains("open")) {
      closeMenu(false);
    }
  });

  /* ---- Active link highlighting via IntersectionObserver ---- */
  function setActiveNav(id) {
    const hasMatch = Array.from(navLinks).some((link) => link.getAttribute("href") === "#" + id);
    if (!hasMatch) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.getAttribute("id"));
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
})();
