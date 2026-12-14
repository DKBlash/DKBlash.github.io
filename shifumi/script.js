// Les trois coups possibles
const coups = ["Pierre", "Feuille", "Ciseaux"];

// Le score est gardé dans deux variables
let scoreJoueur = 0;
let scoreOrdi = 0;

// Renvoie un coup au hasard pour l'ordinateur
// Math.random() donne un nombre entre 0 et 1, on le transforme en 0, 1 ou 2
function coupOrdinateur() {
    const index = Math.floor(Math.random() * coups.length);
    return coups[index];
}

// Compare les deux coups et renvoie "egalite", "gagne" ou "perdu"
function jouer(coupJoueur, coupOrdi) {
    if (coupJoueur === coupOrdi) {
        return "egalite";
    }
    if (
        (coupJoueur === "Pierre" && coupOrdi === "Ciseaux") ||
        (coupJoueur === "Feuille" && coupOrdi === "Pierre") ||
        (coupJoueur === "Ciseaux" && coupOrdi === "Feuille")
    ) {
        return "gagne";
    }
    return "perdu";
}

// Met à jour la page avec le résultat d'une partie
function afficher(coupJoueur, coupOrdi, resultat) {
    document.getElementById("coups").textContent =
        "Vous : " + coupJoueur + " · Ordinateur : " + coupOrdi;

    const zoneResultat = document.getElementById("resultat");
    if (resultat === "gagne") {
        scoreJoueur++;
        zoneResultat.textContent = "Vous avez gagné !";
    } else if (resultat === "perdu") {
        scoreOrdi++;
        zoneResultat.textContent = "Vous avez perdu !";
    } else {
        zoneResultat.textContent = "Égalité !";
    }
    // la classe sert à changer la couleur du texte (vert, rouge ou gris) dans le CSS
    zoneResultat.className = "resultat " + resultat;

    document.getElementById("score-joueur").textContent = scoreJoueur;
    document.getElementById("score-ordi").textContent = scoreOrdi;
}

// Pour chaque bouton de choix, on écoute le clic
document.querySelectorAll(".choix button").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        const coupJoueur = bouton.dataset.coup; // lit l'attribut data-coup du bouton
        const coupOrdi = coupOrdinateur();
        const resultat = jouer(coupJoueur, coupOrdi);
        afficher(coupJoueur, coupOrdi, resultat);
    });
});

// Bouton pour remettre le score à zéro
document.getElementById("rejouer").addEventListener("click", () => {
    scoreJoueur = 0;
    scoreOrdi = 0;
    document.getElementById("score-joueur").textContent = 0;
    document.getElementById("score-ordi").textContent = 0;
    document.getElementById("coups").textContent = "";
    document.getElementById("resultat").textContent = "";
});
