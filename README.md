# Mission Demain

**L’orientation après la 3e, sans stress et sans compte.** Un quiz pour mieux se connaître, des pistes de métiers et de filières, les lycées près de chez soi, et une couche ludique (quêtes, XP, badges, dé) pour avancer.

## À quoi ça sert ?

Un élève de 3e doit choisir sa voie : lycée général, technologique ou professionnel, avec ou sans internat, près ou loin de chez lui. Le site l’aide à y voir plus clair en trois étapes :

1. **Je fais le point sur moi** : un test de 12 questions pour repérer ce que l’élève aime faire.
2. **Je découvre des métiers et des filières** : des fiches simples, des jeux et des liens vers Onisep.
3. **Je cherche des lycées près de chez moi** : par adresse ou code postal, avec la distance et les options.

Le tout tient dans le navigateur : pas de compte, pas de serveur, pas de mot de passe. Les données restent sur l’appareil.

## Ce que l’app sait faire

- **Profils locaux** : un écran de choix à chaque arrivée. Chaque profil a son prénom, ses réponses, ses favoris et sa progression, séparés des autres. La suppression demande une confirmation.
- **Quiz d’intérêts** : 12 questions, 6 dimensions (Fabriquer & manipuler, Comprendre & analyser, Créer & imaginer, Aider & accompagner, Convaincre & diriger, Organiser & gérer), les matières aimées et la voie préférée.
- **Profil d’élève** : les 6 élans, un archétype, les métiers qui pourraient plaire, la voie conseillée et les filières à regarder : 8 en général, 8 en technologique, 10 en professionnel.
- **Métiers** : 39 fiches avec le quotidien, le parcours après la 3e, un salaire indicatif et le lien Onisep. On peut les mettre en favori. Trois mini-jeux : Devine le métier, Vrai ou faux, Duel de salaires.
- **Lycées proches** : recherche par adresse ou code postal, rayon au choix, tri par distance, filtres par voie et par statut (public ou privé), liste des lycées gardés, fiche avec contact et lien Onisep. Quand le site d’un lycée ne répond pas, le bouton « Site du lycée » le signale et la fiche Onisep reste disponible.
- **Couche ludique** : quêtes, XP, 5 niveaux, badges, barre de quêtes sous l’en-tête et dé « Je ne sais pas quoi faire » avec des missions concrètes.
- **Résultats** : un onglet pour retrouver sa voie, ses filières aimées, ses métiers favoris et ses lycées gardés.
- **Pages Crédits et Données personnelles** : accessibles depuis le pied de page.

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

## Sites des lycées injoignables

Certains sites officiels de lycées indiqués par l’Annuaire ne répondent plus. L’app le signale de deux façons :

- **Liste vérifiée** : `src/data/sites-morts.json` contient les hôtes injoignables (toutes leurs adresses testées échouent, après un second essai à 15 s pour celles en délai dépassé ou en erreur réseau, puis une contre-vérification). Pour ces lycées, le bouton « Site du lycée » devient « Site du lycée ne répond pas » et la fiche Onisep reste disponible.
- **Vérification au clic** : pour les autres lycées, l’app teste le site 4 secondes avant de l’ouvrir. Sans réponse, l’onglet se ferme et le bouton indique « Site du lycée ne répond pas ».

Pour mettre à jour la liste (par exemple une fois par trimestre) :

```bash
npm run verifier-sites
```

Pour recontrôler la liste existante (par exemple après un incident réseau) sans relancer tout le scan :

```bash
node scripts/verifier-sites-lycees.mjs --controler
```

Le script interroge l’Annuaire de l’éducation, teste les sites dans un ordre mélangé (délai 8 s), relance une fois les adresses en délai dépassé ou en erreur réseau (délai 15 s), contre-vérifie les hôtes candidats puis réécrit `src/data/sites-morts.json`. Les réponses 401, 403 et 429 sont ignorées (pare-feu anti-robots). La liste n’est fiable qu’à la date indiquée dans le fichier : c’est pourquoi le test au clic la complète.

## Mise en ligne sur GitHub Pages

Le site est statique : il peut être publié tel quel sur GitHub Pages. Le build utilise des chemins relatifs (`base: './'` dans `vite.config.js`), donc il fonctionne à la racine comme dans le sous-dossier `mission-demain`.

Un workflow GitHub Actions (`.github/workflows/deploy.yml`) construit le site et le publie à chaque envoi sur `main`. Pour l’activer, avec un dépôt public (GitHub Pages gratuit demande un dépôt public) :

1. Dans GitHub : **Settings → Pages**.
2. Dans **Build and deployment → Source**, choisis **GitHub Actions**.
3. Envoie sur `main`, ou relance le workflow « Déployer sur GitHub Pages ».

Le site est alors disponible sur https://vampigor.github.io/mission-demain/.

## Sources et crédits

- **Lycées** : Annuaire de l’éducation, publié par le ministère de l’Éducation nationale sur [data.education.gouv.fr](https://data.education.gouv.fr/explore/dataset/fr-en-annuaire-education/), sous Licence Ouverte Etalab 2.0.
- **Adresses** : [Base Adresse Nationale](https://adresse.data.gouv.fr/) (adresse.data.gouv.fr et data.geopf.fr).
- **Métiers et formations** : textes rédigés pour le projet, avec des liens vers les fiches officielles de l’[Onisep](https://www.onisep.fr/metiers). Les salaires sont des ordres de grandeur.
- **Outils** : React et Vite (licence MIT), Lucide (licence ISC), Fontsource pour DM Sans et Fraunces (licence SIL Open Font License).

Les crédits complets sont dans la page **Crédits** de l’application.

## Données personnelles

- Rien n’est envoyé à l’éditeur du site : pas de serveur, pas de compte.
- Tout est stocké dans le navigateur, profil par profil : prénom, réponses au test, progression, favoris, lycées gardés, dernière adresse ou code postal.
- La recherche de lycées envoie l’adresse ou le code postal aux services publics (Base Adresse Nationale, Annuaire de l’éducation).
- Pas de publicité, pas de statistiques, pas de cookies de suivi.
- Un profil se supprime avec sa puce en haut à droite, ou en effaçant les données du navigateur.

La page **Données personnelles** de l’application détaille tout cela.

## Structure du projet

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml        publication sur GitHub Pages
├── index.html
├── package.json
├── scripts/
│   └── verifier-sites-lycees.mjs  vérifie les sites web des lycées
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
    │   ├── SiteLyceeButton.jsx bouton « Site du lycée » (vérifie le site)
    │   ├── Quetes.jsx          quêtes, XP, badges, dé
    │   ├── QuestDock.jsx       barre de quêtes persistante
    │   ├── Resultats.jsx       synthèse (voie, filières, métiers, lycées gardés)
    │   ├── InfoPage.jsx        pages Crédits et Données personnelles
    │   └── SiteFooter.jsx      pied de page commun
    ├── data/
    │   ├── quiz.js             12 questions
    │   ├── metiers.js          39 métiers, 26 filières, dimensions
    │   ├── metiers-details.js  salaires et quotidien des métiers
    │   └── sites-morts.json    hôtes des sites de lycées injoignables
    ├── lib/
    │   ├── orientation.js      calcul du profil et des compatibilités
    │   ├── lycees.js           géocodage et annuaire de l’éducation
    │   ├── sitesWeb.js         sites de lycées injoignables, test au clic
    │   ├── game.js             XP, niveaux, quêtes, badges, missions
    │   └── profiles.js         stockage local des profils
    ├── styles.css              styles principaux
    ├── game.css                styles de la partie ludique
    ├── profiles.css            styles des profils
    └── extras.css              styles des pages Crédits, Données et du pied de page
```

## État du projet

- **Version actuelle : MVP.** Le périmètre est décrit dans le ticket [#1](https://github.com/vampIgor/mission-demain/issues/1).
- Prochaines étapes possibles : contenus pour la 1re et la terminale, export de la synthèse.

## Licence

Le code de Mission Demain est publié sous la [licence MIT](LICENSE).
