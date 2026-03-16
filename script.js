const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const themeToggle = document.getElementById("theme-toggle");

const applyTheme = (theme) => {
  document.body.dataset.theme = theme;

  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  }
};

const storedTheme = localStorage.getItem("portfolio-theme");
const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(storedTheme || (preferredDark ? "dark" : "light"));

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("open"));
  });
}

const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".project-card");
const carousels = document.querySelectorAll("[data-carousel]");

carousels.forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
  const prevButton = carousel.querySelector('[data-direction="prev"]');
  const nextButton = carousel.querySelector('[data-direction="next"]');

  if (!slides.length) {
    return;
  }

  let currentIndex = 0;

  const renderCarousel = (nextIndex) => {
    currentIndex = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === currentIndex);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === currentIndex);
      dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
    });
  };

  prevButton?.addEventListener("click", () => renderCarousel(currentIndex - 1));
  nextButton?.addEventListener("click", () => renderCarousel(currentIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => renderCarousel(index));
  });

  renderCarousel(0);
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter;
    cards.forEach((card) => {
      const category = card.dataset.category;
      const show = filter === "all" || category === filter;
      card.style.display = show ? "block" : "none";
    });
  });
});

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((element) => observer.observe(element));

const copyBtn = document.getElementById("copy-email");
const emailLink = document.getElementById("email-link");
const copyFeedback = document.getElementById("copy-feedback");

if (copyBtn && emailLink && copyFeedback) {
  copyBtn.addEventListener("click", async () => {
    const email = emailLink.textContent.trim();

    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = "Email copiado al portapapeles";
    } catch {
      copyFeedback.textContent = "No se pudo copiar automaticamente";
    }
  });
}
