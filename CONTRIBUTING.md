# Contribuer à Mission Demain

Ce guide rassemble les éléments techniques : démarrer le projet, comprendre sa structure, le publier et proposer des changements.

## Démarrage

Il faut [Node.js](https://nodejs.org) 18 ou plus récent et npm.

```bash
npm ci
npm run dev
```

L’app tourne sur http://localhost:3000.

Pour la version de production :

```bash
npm run build
npm run preview
```

Le projet n’a pas de test automatisé : après une modification, lancez `npm run build` et vérifiez le parcours concerné dans le navigateur (largeur mobile 390 px comprise).

## Mise en ligne sur GitHub Pages

Le site est statique : il peut être publié tel quel sur GitHub Pages. Le build utilise des chemins relatifs (`base: './'` dans `vite.config.js`), donc il fonctionne à la racine comme dans le sous-dossier `mission-demain`.

Un workflow GitHub Actions (`.github/workflows/deploy.yml`) construit le site et le publie à chaque envoi sur `main`. Pour l’activer, avec un dépôt public (GitHub Pages gratuit demande un dépôt public) :

1. Dans GitHub : **Settings → Pages**.
2. Dans **Build and deployment → Source**, choisis **GitHub Actions**.
3. Envoie sur `main`, ou relance le workflow « Déployer sur GitHub Pages ».

Le site est alors disponible sur https://vampigor.github.io/mission-demain/.

## Structure du projet

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml        publication sur GitHub Pages
├── index.html
├── public/
│   └── metiers/              photos des fiches métier (16:9)
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                point d’entrée
    ├── App.jsx                 choix du profil actif
    ├── components/
    │   ├── ProfilePicker.jsx   écran de choix et de création des profils
    │   ├── ProfileApp.jsx      coquille de l’app (navigation, en-tête, dock)
    │   ├── Home.jsx            accueil
    │   ├── Quiz.jsx            test de 12 questions
    │   ├── Profil.jsx          profil d’élève, filières, voie conseillée
    │   ├── Metiers.jsx         explorateur de métiers
    │   ├── JeuxMetiers.jsx     les 3 mini-jeux
    │   ├── FicheMetier.jsx     fiche détaillée d’un métier
    │   ├── Lycees.jsx          recherche de lycées autour de chez soi
    │   ├── Quetes.jsx          quêtes, XP, badges, dé
    │   ├── QuestDock.jsx       barre de quêtes persistante
    │   ├── CarnetQuestions.jsx   carnet de questions à poser (ajout, suppression)
    │   ├── ComparateurLycees.jsx  tableau de 2 ou 3 lycées gardés + carte
    │   ├── Resultats.jsx       synthèse (voie, filières, métiers, lycées gardés)
    │   ├── InfoPage.jsx        pages Crédits et Données personnelles
    │   ├── Signalement.jsx     formulaire de signalement
    │   ├── LanguageSelect.jsx  sélecteur de langue
    │   └── SiteFooter.jsx      pied de page commun
    ├── data/
    │   ├── quiz.js             12 questions
    │   ├── metiers.js          39 métiers, 26 filières, dimensions
    │   ├── metiers-details.js  salaires et quotidien des métiers
    │   ├── metiers-temoignages.js  témoignages d’exemple des métiers
    │   └── metiers-medias.js   photos des métiers (auteur, licence, alt)
    ├── lib/
    │   ├── orientation.js      calcul du profil et des compatibilités
    │   ├── lycees.js           géocodage et annuaire de l’éducation
    │   ├── game.js             XP, niveaux, quêtes, badges, missions
    │   ├── profiles.js         stockage local des profils
    │   ├── lang.js             langues, traduction, dates et nombres localisés
    │   ├── i18n.jsx            contexte React (I18nProvider, useT, useI18n)
    │   └── localiser.js        traduit à l’affichage les métiers et les filières
    ├── i18n/
    │   ├── fr.js, en.js, es.js, it.js, pt.js, de.js   langues disponibles
    │   └── <langue>/<espace>.js   dictionnaires (common, chrome, picker, home, quiz, profil, metiers, jeux, quetes, lycees, resultats, legal, donnees)
    ├── styles.css              styles principaux
    ├── game.css                styles de la partie ludique
    ├── profiles.css            styles des profils
    └── extras.css              styles des pages Crédits, Données et du pied de page
```

## Technologies

- React 18 et Vite 6 (licence MIT).
- Lucide pour les icônes (licence ISC).
- Fontsource pour les polices DM Sans et Fraunces (licence SIL Open Font License).
- Aucun back-end : tout fonctionne dans le navigateur, avec le stockage local (`localStorage`) pour les profils.

## Données et services externes

- **Lycées** : Annuaire de l’éducation (data.education.gouv.fr, Licence Ouverte Etalab 2.0).
- **Adresses** : Base Adresse Nationale (adresse.data.gouv.fr, data.geopf.fr).
- **Signalement** : service Forminit, appelé seulement quand un message est envoyé depuis la page « Signaler ».
- Les photos des métiers sont dans `public/metiers/` (640 × 360, JPEG) ; leurs crédits sont dans `src/data/metiers-medias.js`.

## Conventions de travail

- Une branche par ticket ou par correctif, créée depuis `main` (par exemple `fix/25-photos-temoignages-metiers` ou `docs/readme-contributing`).
- Une pull request par changement, avec un titre clair et `Closes #N` dans le corps quand elle ferme un ticket.
- Le message de fusion reprend le titre de la PR : `Fusionne la PR #N — <titre>`.
- Après la fusion, supprimer la branche et vérifier le déploiement GitHub Pages.
- Écrire en français simple, sans jargon, et garder le site utilisable sans compte ni serveur.
- Les données personnelles restent dans le navigateur : ne pas ajouter d’envoi vers un serveur sans en parler dans la page « Données personnelles ».

## Style de code

- Composants React en `.jsx` dans `src/components/`, fonctions utilitaires dans `src/lib/`, données dans `src/data/`.
- Styles dans les fichiers CSS existants (`styles.css`, `extras.css`, `game.css`, `profiles.css`) ; les classes sont en français (`fiche-photo`, `question-list`…).
- Textes visibles en français simple, avec des phrases courtes et des mots simples.
- Pour les textes traduits : `const t = useT();` puis `t('espace.clé')` dans les composants, et les dictionnaires dans `src/i18n/<langue>/<espace>.js`. Ajouter une clé dans les 6 langues ; le français sert de référence et de repli. Les variables s’écrivent `{nom}`, les pluriels `{ one: '…', other: '…' }` avec `{count}`.
- Les textes des données (métiers, filières, photos) sont dans l’espace `donnees` des dictionnaires et appliqués à l’affichage par `src/lib/localiser.js` ; les fichiers de `src/data/` restent en français et servent de référence.
- Ne pas traduire : les noms propres et sigles (Mission Demain, Onisep, psy-EN, CIO, CAP, BTS, XP…), ni les contenus éditoriaux laissés en français (données des lycées, fiches Onisep, témoignages cités). Les libellés de type d’établissement (`libelle_nature`) sont traduits par la table `lycees.natures`, associée dans `src/lib/lycees.js`.
