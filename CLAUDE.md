# Carnet de guitare — notes pour Claude Code

Appli web statique (PWA), sans build ni dépendance. Utilisateur : Grégoire, débutant en guitare classique ; objectif jouer puis chanter Riptide et Perfect, et progresser techniquement.

## Fichiers
- `index.html` : coquille (menu latéral PC, barre d'onglets téléphone), charge `js/content.js` puis `js/app.js`.
- `js/content.js` : tout le contenu (MODULES, LESSONS, CHORDS, LIBRARY, TIPS…). Format de tablature : `"corde:case/doigté*durée"`, accords avec `+`, `|` = barre de mesure (ex. `6:0+1:7/pa*.333`).
- `js/app.js` : état (localStorage `guitare-classique-v1`), audio (synthèse Karplus-Strong + métronome Web Audio), pages (routeur sur `location.hash`), Note Drop (canvas).
- `css/app.css` : jetons de couleur (thème clair / sombre via `html[data-theme]`), composants, mise en page.
- `sw.js` : cache hors ligne. **Augmenter `VERSION` à chaque modification.**
- `fonts/` (Bricolage Grotesque, Figtree, JetBrains Mono, auto-hébergées), `icons/`.

## Règles
- Tout en français, ton simple et encourageant.
- Pas de paroles ni de mélodies de chansons protégées : pour Riptide/Perfect, seulement accords, rythmes et arpèges génériques.
- Pas de micro : l'appli ne peut pas entendre la guitare (mode « Pas à pas » à la place).
- Tester : `python3 -m http.server` dans ce dossier puis ouvrir http://localhost:8000.
