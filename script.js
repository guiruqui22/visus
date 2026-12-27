"use strict";

// Progressive enhancements only. Core content and navigation work without JS.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion-enabled");
  const sections = document.querySelectorAll(".section-intro,.steps article,.gaze-example,.family-copy,.family-picture,.privacy-grid>div,.download-head,.download-card,.notice,.faq-grid>div");
  sections.forEach(el => el.setAttribute("data-reveal", ""));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting || entry.target.getBoundingClientRect().top < 0) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    }
  }, {rootMargin:"0px 0px -20px 0px", threshold:0.05});
  sections.forEach(el => observer.observe(el));
  reducedMotion.addEventListener("change", event => {
    if (event.matches) {
      observer.disconnect();
      document.documentElement.classList.remove("motion-enabled");
    }
  });
}
