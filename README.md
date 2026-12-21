# Carnet de guitare

Appli installable (téléphone et PC) pour apprendre la guitare classique :

- **Aujourd'hui** : séance du jour, niveau et XP, série de jours, chansons objectif (Riptide, Perfect), routine à cocher ;
- **Parcours** : 23 leçons de guitare classique + pistes Chansons (Riptide) et Perfect, avec tablatures à écouter, métronome et exercices à cocher ;
- **Note Drop** : les notes tombent sur le manche à l'endroit où il faut jouer (modes Regarder et Pas à pas) ;
- **Mes chansons** et **Bibliothèque** (27 morceaux par niveau) ;
- **Séances** (chrono et journal), **Outils** (métronome, sons d'accordage, accords) ;
- fonctionne **hors connexion** une fois ouverte ; thème clair ou sombre.

Aucun outil à installer : ce sont de simples fichiers HTML, CSS et JavaScript.

---

## Étape 1 — Essayer tout de suite sur le PC

Double-clique sur `index.html` (il s'ouvre dans Chrome ou Edge). Tout marche, sauf l'installation et le mode hors connexion, qui demandent l'étape 2.

## Étape 2 — L'appli en ligne

Elle est publiée automatiquement par GitHub Pages à chaque modification du dépôt `gregledit-bot/guitare` :
**https://gregledit-bot.github.io/guitare/**

## Étape 3 — Installer

- **Android (Chrome)** : ouvre l'adresse, menu **⋮** > **Installer l'application** (ou **Ajouter à l'écran d'accueil**).
- **iPhone (Safari)** : ouvre l'adresse, bouton **Partager** > **Sur l'écran d'accueil**.
- **PC (Chrome ou Edge)** : ouvre l'adresse, icône **Installer** à droite de la barre d'adresse.

L'appli s'ouvre alors en plein écran, avec son icône, même sans réseau.

## Ta progression

Elle est enregistrée **sur chaque appareil**. Pour la mettre à l'abri ou passer du PC au téléphone :
**Plus > Réglages > Télécharger une sauvegarde**, puis **Importer une sauvegarde** sur l'autre appareil.

## Mettre à jour l'appli

1. Modifie les fichiers (le contenu des leçons et chansons est dans `js/content.js`).
2. Dans `sw.js`, augmente `VERSION` (par ex. `guitare-v2`), sinon les appareils garderont l'ancienne version en cache.
3. Envoie les fichiers modifiés sur le dépôt GitHub (**Add file > Upload files**, ou `git push`) : la publication se refait toute seule en une minute. Les appareils se mettent à jour à la prochaine ouverture avec du réseau.
