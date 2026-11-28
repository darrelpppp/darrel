/* quiet interactions: scroll reveal + current year. nothing else. */

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sections = document.querySelectorAll(".reveal");

if (reduced || !("IntersectionObserver" in window)) {
  sections.forEach((el) => el.classList.add("is-in"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
  );

  sections.forEach((el) => observer.observe(el));
}

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
