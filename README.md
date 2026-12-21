# Mission Demain

**L’orientation après la 3e, sans stress et sans compte.** Un quiz pour mieux se connaître, des pistes de métiers et de filières, les lycées près de chez soi, et une couche ludique (quêtes, XP, badges, dé) pour avancer.

## À quoi ça sert ?

Un élève de 3e doit choisir sa voie : lycée général, technologique ou professionnel, avec ou sans internat, près ou loin de chez lui. Le site l’aide à y voir plus clair en trois étapes :

1. **Je fais le point sur moi** : un test de 12 questions pour repérer ce que l’élève aime faire.
2. **Je découvre des métiers et des filières** : des fiches simples, des jeux et des liens vers Onisep.
3. **Je cherche des lycées près de chez moi** : par adresse ou code postal, avec la distance et les options.

Le tout tient dans le navigateur : pas de compte, pas de serveur, pas de mot de passe. Les données restent sur l’appareil.

## Ce que l’app sait faire

- **Profils locaux** : au chargement, le dernier profil ouvert se rouvre directement s’il existe encore ; le bouton « Changer de profil » (puce en haut à droite) affiche la liste. Chaque profil a son prénom, ses réponses, ses favoris et sa progression, séparés des autres. La suppression demande une confirmation.
- **Quiz d’intérêts** : 12 questions, 6 dimensions (Fabriquer & manipuler, Comprendre & analyser, Créer & imaginer, Aider & accompagner, Convaincre & diriger, Organiser & gérer), les matières aimées (étape que l’on peut passer : les filières sont alors calculées sans bonus matières) et la voie préférée.
- **Profil d’élève** : les 6 élans, un archétype, les métiers qui pourraient plaire, la voie conseillée et les filières à regarder : 8 en général, 8 en technologique, 10 en professionnel. Quand « Fabriquer & manipuler » est dans les 3 premiers élans, un métier concret (menuisier, mécanicien, électricien, technicien de maintenance) figure dans les 6 métiers proposés.
- **Métiers** : 39 fiches avec une photo, le quotidien, un témoignage d’exemple, le parcours après la 3e, un salaire indicatif et le lien Onisep. La recherche ignore les accents et les majuscules, cherche aussi dans le pitch, le quotidien et le parcours (mots du quotidien comme « bois » ou « réparer »), et propose « Vouliez-vous dire : » avec les métiers proches en cas de faute de frappe (« menusier » → Menuisier·ère). On peut les mettre en favori. Trois mini-jeux : Devine le métier, Vrai ou faux, Duel de salaires.
- **Lycées proches** : recherche par adresse ou code postal, rayon au choix, tri par distance, filtres par voie et par statut (public ou privé), liste des lycées gardés, fiche avec contact et lien Onisep. Un message rappelle que certaines fiches de l’annuaire de l’État ne sont pas à jour et qu’un lien mort se retrouve en cherchant le lycée par son nom.
- **Comparateur de lycées** : avec au moins 2 lycées gardés, un bouton « Comparer » ouvre un tableau de 2 ou 3 lycées (distance, statut, voies, internat, restauration, apprentissage, adresse, contact, lien Onisep) et un lien « Voir sur une carte » (Google Maps). Tout vient des lycées déjà enregistrés, sans nouvel appel réseau ; les spécialités et les portes ouvertes renvoient vers la fiche Onisep.
- **Couche ludique** : quêtes, XP, 5 niveaux, badges, barre de quêtes sous l’en-tête et dé « Je ne sais pas quoi faire » avec des missions concrètes.
- **Résultats** : un onglet pour retrouver sa voie, ses filières aimées, ses métiers favoris et ses lycées gardés, avec un comparateur quand 2 lycées ou plus sont gardés. Un carnet « Mes questions » permet d’ajouter et de supprimer jusqu’à 10 questions à poser au professeur principal, au psy-EN ou au CIO (200 caractères par question), gardées dans le profil. Quand le test est fait, un bouton « Imprimer mes résultats » ouvre l’impression du navigateur (ou l’enregistrement en PDF) : une feuille de style d’impression masque le menu, le pied de page et les boutons, et affiche en tête le prénom du profil et la date du jour.
- **Pages Crédits et Données personnelles** : accessibles depuis le pied de page. Chaque page commence par un résumé court (qui fournit les lycées, les adresses et les métiers ; ou « pas de compte, pas de cookie de suivi, tout reste sur cet appareil »), puis le détail est replié dans des blocs « Voir plus » (`<details>`) sans rien supprimer. Une page « Signaler un problème ou proposer une idée » (pied de page et Crédits) envoie un message sans compte via le service Forminit (type de message, texte, photo facultative ; navigateur et page joints automatiquement). Le lien GitHub reste disponible, avec la mention qu’un compte GitHub est demandé.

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
- **Métiers et formations** : textes rédigés pour le projet, avec des liens vers les fiches officielles de l’[Onisep](https://www.onisep.fr/metiers). Les salaires sont des ordres de grandeur. Les témoignages sont des exemples réalistes rédigés pour le site.
- **Photos des fiches métier** : images de [Wikimedia Commons](https://commons.wikimedia.org/), sous licence libre ou domaine public (auteur et licence indiqués sous chaque photo).
- **Outils** : React et Vite (licence MIT), Lucide (licence ISC), Fontsource pour DM Sans et Fraunces (licence SIL Open Font License).

Les crédits complets sont dans la page **Crédits** de l’application.

## Données personnelles

- Rien n’est envoyé à l’éditeur du site : pas de serveur, pas de compte.
- Tout est stocké dans le navigateur, profil par profil : prénom, réponses au test, progression, favoris, lycées gardés, questions à poser, dernière adresse ou code postal. Le dernier profil ouvert est mémorisé pour être rouvert au chargement.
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
