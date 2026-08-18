/* ============================================================
   Personal Developer Portfolio — main.js
   Handles: mobile nav, typed hero, project rendering,
   scroll reveal, smooth scrolling, contact form validation.
   ============================================================ */

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Mobile navigation ---------- */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the menu after clicking a link (mobile)
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- Animated hero: typewriter ---------- */
const phrases = [
  "web applications.",
  "data science projects.",
  "machine learning models.",
  "responsive interfaces.",
];
const typedEl = document.getElementById("typed");

if (typedEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let pIndex = 0;
  let cIndex = 0;
  let deleting = false;

  const tick = () => {
    const current = phrases[pIndex];
    cIndex += deleting ? -1 : 1;
    typedEl.textContent = current.slice(0, cIndex);

    let delay = deleting ? 45 : 90;

    if (!deleting && cIndex === current.length) {
      delay = 1600;              // pause at full word
      deleting = true;
    } else if (deleting && cIndex === 0) {
      deleting = false;
      pIndex = (pIndex + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };
  tick();
} else if (typedEl) {
  typedEl.textContent = phrases[0];   // static fallback
}

/* ---------- Projects showcase ---------- */
const projects = [
  {
    icon: "🎬",
    title: "Netflix Clone",
    description:
      "A responsive Netflix landing page clone built with front-end technologies, recreating the streaming UI, layout, and interactive elements.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "#",
    code: "#",
  },
  {
    icon: "🏥",
    title: "Medical Health Care Management",
    description:
      "A healthcare management system to handle patients, doctors, and appointment records, with secure data storage and an organized admin workflow.",
    tags: ["HTML", "CSS", "JavaScript", "Python", "SQL"],
    demo: "#",
    code: "#",
  },
  {
    icon: "🌦️",
    title: "Weather Forecasting Prediction System",
    description:
      "A machine learning system that predicts weather using data analysis and ML models, with data processing, visualization, and storage.",
    tags: ["Python", "scikit-learn", "Pandas", "NumPy", "OpenCV", "MongoDB", "Matplotlib"],
    demo: "#",
    code: "#",
  },
];

const grid = document.getElementById("projectsGrid");

function renderProjects() {
  const html = projects
    .map(
      (p) => `
      <article class="project-card reveal">
        <div class="project-card__top">
          <span class="project-card__icon" aria-hidden="true">${p.icon}</span>
          <div class="project-card__links">
            <a href="${p.code}" target="_blank" rel="noopener">Code</a>
            <a href="${p.demo}" target="_blank" rel="noopener">Live</a>
          </div>
        </div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="project-card__tags">
          ${p.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
  grid.innerHTML = html;
}
renderProjects();

/* ---------- Scroll reveal (IntersectionObserver) ---------- */
const revealItems = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealItems.forEach((el) => io.observe(el));

/* ---------- Smooth scroll (progressive enhancement) ---------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const id = anchor.getAttribute("href");
    if (id === "#" || id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* ---------- Contact form validation ---------- */
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

const validators = {
  name: (v) =>
    v.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).",
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
      ? ""
      : "Please enter a valid email address.",
  message: (v) =>
    v.trim().length >= 10 ? "" : "Message should be at least 10 characters.",
};

function validateField(input) {
  const rule = validators[input.name];
  if (!rule) return true;
  const error = rule(input.value);
  const field = input.closest(".field");
  const errorEl = field.querySelector(".field__error");
  errorEl.textContent = error;
  field.classList.toggle("field--invalid", Boolean(error));
  return !error;
}

// Live validation as the user leaves / edits each field
["name", "email", "message"].forEach((id) => {
  const input = document.getElementById(id);
  input.addEventListener("blur", () => validateField(input));
  input.addEventListener("input", () => {
    if (input.closest(".field").classList.contains("field--invalid")) {
      validateField(input);
    }
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "";
  statusEl.className = "form-status";

  const inputs = [...form.querySelectorAll("input, textarea")];
  const allValid = inputs.map(validateField).every(Boolean);

  if (!allValid) {
    statusEl.textContent = "Please fix the errors above and try again.";
    statusEl.classList.add("form-status--err");
    return;
  }

  // No backend in this static build — simulate a successful send.
  // To make it live, connect to Formspree, Netlify Forms, or your own API.
  statusEl.textContent = "Thanks! Your message has been sent. ✅";
  statusEl.classList.add("form-status--ok");
  form.reset();
});
