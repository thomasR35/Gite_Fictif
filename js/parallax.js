/**
 * parallax.js
 * Déplace les fonds à des vitesses différentes selon la position de scroll.
 * Chaque élément [data-parallax] possède un attribut data-speed (0 à 1).
 */

const heroBg     = document.getElementById('hero-bg');
const parallaxBgs = document.querySelectorAll('[data-parallax]');

function updateParallax() {
  const scrollY = window.scrollY;

  // Hero : fond qui monte doucement pendant le défilement
  if (heroBg) {
    heroBg.style.transform = `translateY(${scrollY * 0.45}px)`;
  }

  // Bandeaux : décalage centré sur le milieu de la section
  parallaxBgs.forEach((bg) => {
    const section = bg.closest('[data-parallax-section]');
    if (!section) return;

    const rect   = section.getBoundingClientRect();
    const center = rect.top + rect.height / 2 - window.innerHeight / 2;
    const speed  = parseFloat(bg.dataset.speed) || 0.3;

    bg.style.transform = `translateY(${center * speed}px)`;
  });
}

window.addEventListener('scroll', updateParallax, { passive: true });

// Appel initial pour positionner correctement dès le chargement
updateParallax();
