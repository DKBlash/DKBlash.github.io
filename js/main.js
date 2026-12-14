// ===== 1. Menu mobile =====
// On récupère le bouton "Menu" et la barre de navigation grâce à leur classe
const boutonMenu = document.querySelector(".bouton-menu");
const menu = document.querySelector(".menu");

// Quand on clique sur le bouton, on ajoute ou on enlève la classe "ouvert"
// (le CSS affiche le menu seulement quand il a cette classe)
boutonMenu.addEventListener("click", () => {
    const estOuvert = menu.classList.toggle("ouvert");
    // aria-expanded indique aux lecteurs d'écran si le menu est ouvert
    boutonMenu.setAttribute("aria-expanded", estOuvert);
});

// Quand on clique sur un lien du menu, on referme le menu
menu.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
        menu.classList.remove("ouvert");
        boutonMenu.setAttribute("aria-expanded", false);
    });
});

// ===== 2. Année automatique dans le pied de page =====
document.getElementById("annee").textContent = new Date().getFullYear();
