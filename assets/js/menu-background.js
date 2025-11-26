// Schimbă background-ul în funcție de secțiune + active tab + scroll smooth
document.addEventListener("DOMContentLoaded", () => {
  const bgLayer = document.querySelector(".menu-bg-layer");
  const sections = document.querySelectorAll(".menu-section");
  const navLinks = document.querySelectorAll(".menu-nav a");

  if (!bgLayer || !sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const key = entry.target.dataset.bgKey;
        if (key) {
          bgLayer.className = "menu-bg-layer menu-bg-" + key;
        }

        navLinks.forEach((link) => {
          const id = link.getAttribute("href").replace("#", "");
          link.classList.toggle("active", id === entry.target.id);
        });
      });
    },
    {
      threshold: 0.45,
    }
  );

  sections.forEach((sec) => observer.observe(sec));

  // scroll smooth la click pe categorii
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href").replace("#", "");
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();

      const offset = 240; // distanță de sub header + bară categorie
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    });
  });
});
