(() => {
  "use strict";

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
      primaryNav.classList.toggle("is-open", !isOpen);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "メニューを開く");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  const categoryButtons = document.querySelectorAll(".category-button");
  const postCards = document.querySelectorAll(".post-card");
  const emptyFilter = document.querySelector("#empty-filter");

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;
      let visibleCount = 0;

      categoryButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });

      postCards.forEach((card) => {
        const visible = selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (emptyFilter) emptyFilter.hidden = visibleCount !== 0;
    });
  });

  const clock = document.querySelector("#local-clock");
  const updateClock = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(new Date());
  };

  updateClock();
  window.setInterval(updateClock, 1000);

  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = ["home", "latest", "categories", "about"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const targetId = entry.target.id;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${targetId}`;
          link.classList.toggle("active", active);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => observer.observe(section));
  }
})();