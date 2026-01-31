const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const pills = document.querySelectorAll(".pill");
const listings = document.querySelectorAll(".listing-card");

pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pills.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });

    pill.classList.add("active");
    pill.setAttribute("aria-selected", "true");

    const filter = pill.dataset.filter;
    listings.forEach((card) => {
      if (filter === "all" || card.dataset.type.includes(filter)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

const form = document.querySelector(".contact-form");
const toast = document.getElementById("toast");

if (form && toast) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    toast.classList.add("show");
    form.reset();

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  });
}
