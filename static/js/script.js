// Ouvre / ferme le menu + change l'icône hamburger en croix
function toggleMenu() {
  nav.classList.toggle("active");
  const hamburger = document.getElementById("hamburger");
  if (nav.classList.contains("active")) {
    hamburger.classList.replace("fa-bars", "fa-xmark");
  } else {
    hamburger.classList.replace("fa-xmark", "fa-bars");
  }
}

// Ferme le menu au clic sur un lien
document.querySelectorAll(".nav-links a").forEach((l) =>
  l.addEventListener("click", () => {
    nav.classList.remove("active");
    document
      .getElementById("hamburger")
      .classList.replace("fa-xmark", "fa-bars");
  }),
);
