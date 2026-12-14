// Version JavaScript de mon Shifumi PHP, pour qu'il soit jouable sur GitHub Pages
// (GitHub Pages n'exécute pas le PHP). Même logique : règles, statistiques et IA HAL.

const COUPS = ["Pierre", "Feuille", "Ciseaux"];
const EMOJIS = { Pierre: "✊", Feuille: "✋", Ciseaux: "✌️" };

// ===== État de la partie =====
// En PHP, il était dans $_SESSION. Ici, on le garde dans sessionStorage :
// il survit à un rechargement de la page et s'efface quand on ferme l'onglet.
function nouvelEtat() {
    return { hal: [], joueur: [], victoiresJoueur: 0, victoiresHal: 0, egalites: 0, debut: null };
}
let etat = JSON.parse(sessionStorage.getItem("shifumi")) || nouvelEtat();

function sauvegarder() {
    sessionStorage.setItem("shifumi", JSON.stringify(etat));
}

// ===== Règles du jeu =====
function jouer(joueur, ordi) {
    if (joueur === ordi) {
        return "egalite";
    }
    if (
        (joueur === "Pierre" && ordi === "Ciseaux") ||
        (joueur === "Feuille" && ordi === "Pierre") ||
        (joueur === "Ciseaux" && ordi === "Feuille")
    ) {
        return "gagne";
    }
    return "perdu";
}

// ===== IA HAL : cycle de 5 tours (même logique que hal.php) =====
function coupQuiBat(coup) {
    const bat = { Pierre: "Feuille", Feuille: "Ciseaux", Ciseaux: "Pierre" };
    return bat[coup];
}

// Le coup que HAL n'a jamais joué, ou pas joué depuis le plus longtemps
function coupLeMoinsRecent(historiqueHal) {
    let meilleur = COUPS[0];
    let meilleurRang = Infinity;
    for (const coup of COUPS) {
        const rang = historiqueHal.lastIndexOf(coup); // -1 si jamais joué
        if (rang < meilleurRang) {
            meilleurRang = rang;
            meilleur = coup;
        }
    }
    return meilleur;
}

function choisirCoupHAL(historiqueHal, historiqueJoueur) {
    const nb = historiqueHal.length;
    const tour = (nb % 5) + 1; // 1 à 5

    switch (tour) {
        case 2: return coupQuiBat(historiqueJoueur[nb - 1]); // bat le coup du joueur au tour 1
        case 3: return historiqueHal[nb - 2];                // répète son coup du tour 1
        case 4: return coupLeMoinsRecent(historiqueHal);
        case 5: return historiqueJoueur[nb - 1];             // répète le coup du joueur au tour 4
        default: return COUPS[Math.floor(Math.random() * COUPS.length)]; // tour 1 : au hasard
    }
}

// ===== Affichage =====
const ecranChoix = document.getElementById("ecran-choix");
const ecranResultat = document.getElementById("ecran-resultat");
const message = document.getElementById("message");

function afficherStats() {
    document.getElementById("numero-tour").textContent = etat.joueur.length + 1;
    document.getElementById("zone-stats").hidden = etat.debut === null;
    document.getElementById("victoires-joueur").textContent = etat.victoiresJoueur;
    document.getElementById("victoires-hal").textContent = etat.victoiresHal;
    document.getElementById("egalites").textContent = etat.egalites;
    document.getElementById("debut").textContent = etat.debut;
}

function afficherResultat(coupJoueur, coupHal, resultat) {
    const textes = { gagne: "Vous avez gagné !", perdu: "Vous avez perdu !", egalite: "Égalité !" };
    document.getElementById("emoji-joueur").textContent = EMOJIS[coupJoueur];
    document.getElementById("coup-joueur").textContent = coupJoueur;
    document.getElementById("emoji-hal").textContent = EMOJIS[coupHal];
    document.getElementById("coup-hal").textContent = coupHal;

    const zone = document.getElementById("resultat");
    zone.textContent = textes[resultat];
    zone.className = "resultat " + resultat; // la classe donne la couleur (CSS)

    ecranChoix.hidden = true;
    ecranResultat.hidden = false;
}

// ===== Événements =====
document.querySelectorAll(".bouton-choix").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        const coupJoueur = bouton.dataset.coup;
        const coupHal = choisirCoupHAL(etat.hal, etat.joueur);

        // On mémorise APRÈS que HAL a choisi (sinon HAL verrait le coup du joueur)
        etat.hal.push(coupHal);
        etat.joueur.push(coupJoueur);

        const resultat = jouer(coupJoueur, coupHal);
        if (resultat === "gagne") etat.victoiresJoueur++;
        else if (resultat === "perdu") etat.victoiresHal++;
        else etat.egalites++;

        if (etat.debut === null) {
            etat.debut = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
        }

        sauvegarder();
        message.hidden = true;
        afficherResultat(coupJoueur, coupHal, resultat);
        afficherStats();
    });
});

document.getElementById("rejouer").addEventListener("click", () => {
    ecranResultat.hidden = true;
    ecranChoix.hidden = false;
});

document.getElementById("terminer").addEventListener("click", () => {
    const nbTours = etat.joueur.length;
    const taux = Math.round((etat.victoiresJoueur / nbTours) * 100);
    message.textContent = `Partie terminée : ${nbTours} tour(s), ${taux} % de victoires.`;
    message.hidden = false;

    etat = nouvelEtat();
    sessionStorage.removeItem("shifumi");
    ecranResultat.hidden = true;
    ecranChoix.hidden = false;
    afficherStats();
});

afficherStats();
