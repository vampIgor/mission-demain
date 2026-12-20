// Détails complémentaires pour chaque métier.
// salaireMin : salaire brut mensuel indicatif en début de carrière (pour le duel des salaires).
// salaire : fourchette affichée. Ce sont des ordres de grandeur.
export const METIER_DETAILS = {
  // R — concret
  mecanicien: {
    salaire: '1 900 – 2 300 €',
    salaireMin: 1900,
    quotidien:
      'Diagnostiquer une panne, remplacer des pièces, essayer le véhicule et expliquer la réparation au client.',
  },
  menuisier: {
    salaire: '1 850 – 2 300 €',
    salaireMin: 1850,
    quotidien:
      'Prendre les mesures, découper et assembler le bois, puis poser meubles, fenêtres ou escaliers chez le client.',
  },
  electricien: {
    salaire: '1 900 – 2 400 €',
    salaireMin: 1900,
    quotidien:
      'Tirer des câbles, installer des prises et des tableaux, puis vérifier que tout fonctionne en sécurité.',
  },
  cuisinier: {
    salaire: '1 800 – 2 300 €',
    salaireMin: 1800,
    quotidien:
      'Préparer les produits, cuisiner les plats à la commande et ranger la cuisine en respectant l’hygiène.',
  },
  paysagiste: {
    salaire: '1 800 – 2 200 €',
    salaireMin: 1800,
    quotidien: 'Préparer les sols, planter, tailler et entretenir des jardins, des parcs ou des espaces verts.',
  },
  maintenance: {
    salaire: '2 000 – 2 500 €',
    salaireMin: 2000,
    quotidien:
      'Surveiller les machines, repérer une panne et la réparer vite pour éviter l’arrêt de l’usine.',
  },
  pompier: {
    salaire: '2 000 – 2 500 €',
    salaireMin: 2000,
    quotidien:
      'Intervenir sur les incendies, les accidents et les secours à personne, et s’entraîner entre deux interventions.',
  },
  // I — comprendre
  ingenieur: {
    salaire: '2 800 – 3 600 €',
    salaireMin: 2800,
    quotidien: 'Étudier un besoin, dessiner une solution, calculer sa solidité et suivre sa fabrication.',
  },
  medecin: {
    salaire: '3 800 – 4 800 €',
    salaireMin: 3800,
    quotidien: 'Écouter le patient, poser un diagnostic, prescrire un traitement et suivre les soins.',
  },
  labo: {
    salaire: '1 900 – 2 300 €',
    salaireMin: 1900,
    quotidien: 'Préparer des échantillons, lancer des analyses et noter les résultats avec précision.',
  },
  dev: {
    salaire: '2 400 – 3 000 €',
    salaireMin: 2400,
    quotidien: 'Écrire du code, tester un site ou une application et corriger les bugs.',
  },
  chercheur: {
    salaire: '2 300 – 2 800 €',
    salaireMin: 2300,
    quotidien:
      'Lire les travaux existants, faire des expériences, analyser les résultats et publier ses découvertes.',
  },
  veterinaire: {
    salaire: '2 500 – 3 200 €',
    salaireMin: 2500,
    quotidien: 'Examiner les animaux, soigner les blessures, vacciner et rassurer les propriétaires.',
  },
  data: {
    salaire: '2 600 – 3 200 €',
    salaireMin: 2600,
    quotidien: 'Nettoyer des données, créer des graphiques et expliquer ce qu’ils montrent à son équipe.',
  },
  // A — créer
  graphiste: {
    salaire: '1 900 – 2 400 €',
    salaireMin: 1900,
    quotidien:
      'Échanger avec le client, chercher des idées, dessiner des maquettes et les retoucher jusqu’au rendu final.',
  },
  architecte: {
    salaire: '2 300 – 2 900 €',
    salaireMin: 2300,
    quotidien:
      'Écouter le projet, dessiner les plans, respecter les règles de construction et suivre le chantier.',
  },
  video: {
    salaire: '1 900 – 2 400 €',
    salaireMin: 1900,
    quotidien: 'Trier les images, couper les plans, ajouter du son et des effets pour raconter une histoire.',
  },
  musicien: {
    salaire: '1 600 – 2 500 €',
    salaireMin: 1600,
    quotidien: 'Répéter, composer, jouer en concert ou enregistrer des morceaux, et parfois donner des cours.',
  },
  journaliste: {
    salaire: '2 100 – 2 600 €',
    salaireMin: 2100,
    quotidien:
      'Chercher une info, vérifier les faits, interroger des témoins et écrire ou enregistrer un sujet.',
  },
  designer: {
    salaire: '2 000 – 2 500 €',
    salaireMin: 2000,
    quotidien: 'Observer les usages, dessiner des objets, fabriquer des maquettes et les tester.',
  },
  styliste: {
    salaire: '1 900 – 2 400 €',
    salaireMin: 1900,
    quotidien: 'Chercher des tendances, dessiner des modèles, choisir les tissus et présenter une collection.',
  },
  // S — aider
  infirmier: {
    salaire: '2 000 – 2 500 €',
    salaireMin: 2000,
    quotidien: 'Accueillir le patient, faire les soins, donner les médicaments et noter son évolution.',
  },
  enseignant: {
    salaire: '2 100 – 2 500 €',
    salaireMin: 2100,
    quotidien: 'Préparer les cours, expliquer, faire travailler les élèves et évaluer leurs progrès.',
  },
  educateur: {
    salaire: '1 900 – 2 400 €',
    salaireMin: 1900,
    quotidien: 'Rencontrer les jeunes, organiser des activités et les accompagner dans leurs projets.',
  },
  'aide-soignant': {
    salaire: '1 800 – 2 100 €',
    salaireMin: 1800,
    quotidien: 'Aider les patients à se lever, se laver et manger, et transmettre les infos à l’équipe.',
  },
  'assistant-social': {
    salaire: '2 000 – 2 400 €',
    salaireMin: 2000,
    quotidien: 'Écouter les personnes, étudier leur situation et les orienter vers les bonnes aides.',
  },
  psy: {
    salaire: '2 200 – 2 800 €',
    salaireMin: 2200,
    quotidien:
      'Recevoir des personnes, les écouter et les aider à comprendre ce qu’elles vivent, avec des tests si besoin.',
  },
  kine: {
    salaire: '2 100 – 2 700 €',
    salaireMin: 2100,
    quotidien: 'Évaluer les difficultés à bouger, faire faire des exercices et suivre les progrès du patient.',
  },
  // E — convaincre
  commercial: {
    salaire: '2 100 – 2 800 €',
    salaireMin: 2100,
    quotidien: 'Prospecter des clients, leur présenter un produit et négocier une vente.',
  },
  'chef-projet': {
    salaire: '2 600 – 3 300 €',
    salaireMin: 2600,
    quotidien: 'Fixer les étapes, répartir le travail, suivre les délais et régler les problèmes.',
  },
  entrepreneur: {
    salaire: 'Variable',
    salaireMin: null,
    quotidien: 'Trouver une idée, tester le marché, gérer les clients et les finances de son entreprise.',
  },
  avocat: {
    salaire: '2 500 – 3 500 €',
    salaireMin: 2500,
    quotidien: 'Étudier un dossier, chercher les textes de loi et plaider pour défendre son client.',
  },
  communication: {
    salaire: '2 000 – 2 500 €',
    salaireMin: 2000,
    quotidien:
      'Préparer une campagne, écrire des messages et choisir les bons canaux pour toucher le public.',
  },
  hotelier: {
    salaire: '2 000 – 2 600 €',
    salaireMin: 2000,
    quotidien: 'Accueillir les clients, coordonner l’équipe et gérer le budget de l’établissement.',
  },
  // C — organiser
  comptable: {
    salaire: '2 000 – 2 500 €',
    salaireMin: 2000,
    quotidien: 'Enregistrer les factures, vérifier les comptes et préparer les déclarations de l’entreprise.',
  },
  'assistant-direction': {
    salaire: '2 000 – 2 500 €',
    salaireMin: 2000,
    quotidien: 'Gérer l’agenda, préparer les réunions et rédiger les comptes rendus.',
  },
  banquier: {
    salaire: '2 100 – 2 600 €',
    salaireMin: 2100,
    quotidien: 'Recevoir les clients, étudier leurs projets et proposer des produits ou des crédits adaptés.',
  },
  logisticien: {
    salaire: '1 900 – 2 300 €',
    salaireMin: 1900,
    quotidien: 'Planifier les livraisons, suivre les stocks et organiser l’entrepôt.',
  },
  gestionnaire: {
    salaire: '1 900 – 2 300 €',
    salaireMin: 1900,
    quotidien: 'Classer les dossiers, mettre à jour les données et répondre aux demandes administratives.',
  },
};
