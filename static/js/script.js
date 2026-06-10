// Ouvre / ferme le menu
function toggleMenu() {
    nav.classList.toggle('active');
}

// Ferme le menu au clic sur un lien
document.querySelectorAll('.nav-links a').forEach(l => l.addEventListener('click', () => nav.classList.remove('active')));