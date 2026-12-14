# Portfolio · Dylan Mensah

Mon site personnel, en ligne sur **https://dkblash.github.io**.
Il présente mon profil, mes compétences et mes projets, pour ma recherche d'alternance en Bachelor Informatique (ESGI Rennes).

**Technologies :** HTML, CSS, JavaScript (sans framework), Git, GitHub Pages.

## Organisation des fichiers

```
├── index.html        → la page du portfolio (le contenu)
├── css/style.css     → la mise en forme (couleurs, grilles, version mobile)
├── js/main.js        → le menu mobile et l'année du pied de page
└── shifumi/          → mon jeu pierre-feuille-ciseaux
    ├── index.html
    ├── style.css
    └── script.js
```

## Comment ça marche

### HTML (`index.html`)
La page est découpée en **sections** (`<section id="projets">`…). Les liens du menu pointent vers ces `id` (`href="#projets"`), ce qui fait défiler la page jusqu'à la bonne section. J'utilise des balises qui ont un sens (`header`, `nav`, `main`, `section`, `article`, `footer`) : c'est plus lisible et meilleur pour l'accessibilité.

### CSS (`css/style.css`)
- **Variables** (`--marine`, `--bleu`…) : les couleurs sont définies une seule fois en haut du fichier et réutilisées partout.
- **Flexbox** pour aligner des éléments sur une ligne (menu, boutons, étiquettes).
- **Grid** pour les cartes : `repeat(auto-fit, minmax(16rem, 1fr))` crée automatiquement autant de colonnes que la largeur de l'écran le permet.
- **Responsive** : le bloc `@media (max-width: 40rem)` ne s'applique que sur petit écran. Il cache le menu et affiche un bouton « Menu » à la place.
- `position: sticky` garde l'en-tête en haut de l'écran pendant le défilement.

### JavaScript (`js/main.js`)
- Au clic sur le bouton « Menu », le script ajoute ou enlève la classe `ouvert` sur le menu (`classList.toggle`). Le CSS affiche le menu seulement quand il a cette classe.
- L'année du pied de page est calculée avec `new Date().getFullYear()`, elle se met donc à jour toute seule.

### Le Shifumi (`shifumi/script.js`)
1. Chaque bouton a un attribut `data-coup` (Pierre, Feuille ou Ciseaux).
2. Au clic, HAL choisit son coup avec `choisirCoupHAL()` selon le tour du cycle (`(nombre de coups % 5) + 1`).
3. La fonction `jouer()` compare les deux coups et renvoie `gagne`, `perdu` ou `egalite`.
4. `afficherResultat()` et `afficherStats()` mettent la page à jour, et l'état est sauvegardé dans `sessionStorage`.

Le jeu d'origine est mon projet ESGI en PHP + MySQL (IA HAL, statistiques, base de données). GitHub Pages n'héberge que des sites statiques (HTML, CSS, JS) et ne peut pas exécuter de PHP : j'ai donc adapté le jeu en JavaScript pour qu'il soit jouable ici.
- La logique est la même : règles, statistiques et IA **HAL** (cycle de 5 tours).
- `$_SESSION` en PHP devient `sessionStorage` en JavaScript : la partie survit au rechargement de la page et s'efface quand on ferme l'onglet.
- La version JavaScript n'enregistre rien en base : aucune donnée personnelle n'est collectée.

## Mise en ligne avec GitHub Pages
Le dépôt s'appelle `DKBlash.github.io`. GitHub publie automatiquement la branche `main` à l'adresse https://dkblash.github.io. À chaque `git push`, le site est mis à jour en une minute environ.

## Lancer le site sur son ordinateur
Il suffit d'ouvrir `index.html` dans un navigateur, ou d'utiliser l'extension **Live Server** de VS Code.

## Outils utilisés
VS Code, Git et GitHub. Je me suis aidé d'un assistant IA pour structurer le projet, puis j'ai relu et compris chaque partie du code.
