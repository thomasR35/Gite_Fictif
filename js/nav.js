/**
 * nav.js
 * Gestion de la navigation : classe scrolled au défilement
 */

const nav = document.getElementById('main-nav');

function handleNavScroll() {
  nav.classList.toggle('nav--scrolled', window.scrollY > 80);
}

window.addEventListener('scroll', handleNavScroll, { passive: true });

// État initial (utile si la page est rechargée mi-scroll)
handleNavScroll();
