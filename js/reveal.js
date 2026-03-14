/**
 * reveal.js
 * Déclenche l'animation d'apparition des éléments .reveal
 * au moment où ils entrent dans le viewport (IntersectionObserver).
 */

const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animation unique
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));
