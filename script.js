document.addEventListener("DOMContentLoaded", () => {
  const typingEl = document.getElementById("typingText");
  if (typingEl) {
    const fullName = typingEl.textContent.trim() || "Siva Satya Trinadh Gorrela";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
      const speed = 55;
      let index = 0;
      typingEl.textContent = "";

      function typeEffect() {
        if (index < fullName.length) {
          typingEl.textContent += fullName.charAt(index);
          index++;
          setTimeout(typeEffect, speed);
        }
      }

      typeEffect();
    }
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (menuToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("open") &&
        !event.target.closest("#navbar")
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && navMenu.classList.contains("open")) {
        closeMenu();
      }
    });
  }
});
