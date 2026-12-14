(function () {
  const config = window.SITE_CONFIG || {};
  const progress = document.getElementById("readingProgress");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  function applyConfigLinks() {
    document.querySelectorAll("[data-config-link]").forEach((el) => {
      const key = el.getAttribute("data-config-link");
      let value = config[key];
      if (!value) {
        if (key === "email") {
          el.href = "mailto:";
          el.addEventListener("click", (event) => {
            event.preventDefault();
            alert("Please add your email address in assets/js/site-config.js before publishing.");
          });
        } else {
          el.style.display = "none";
        }
        return;
      }
      if (key === "email" && !value.startsWith("mailto:")) value = "mailto:" + value;
      el.href = value;
    });

    document.querySelectorAll("[data-project-link]").forEach((el) => {
      const key = el.getAttribute("data-project-link");
      const value = (config.projects || {})[key];
      if (value) {
        el.href = value;
        el.classList.remove("is-configurable");
        el.style.display = "inline-block";
      }
    });
  }
  applyConfigLinks();

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const value = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = value + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section-heading, .project-feature, .project-card, .research-card, .timeline-item, .writing-panel").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a[href^='#']");
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => activeObserver.observe(section));
})();
