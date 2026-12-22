import { METIER_DETAILS } from './metiers-details.js';
import { TEMOIGNAGES_METIERS } from './metiers-temoignages.js';

export const DIM_META = {
  R: {
    key: 'R',
    label: 'Fabriquer & manipuler',
    short: 'Concret',
    color: '#d9703a',
    archetype: 'Bâtisseur·se',
    summary: 'Tu aimes le concret : fabriquer, manipuler, voir le résultat de tes mains.',
    desc: 'Tu préfères agir, tester, construire. Les outils, les machines et le travail manuel te parlent.',
  },
  I: {
    key: 'I',
    label: 'Comprendre & analyser',
    short: 'Curieux·se',
    color: '#3b6ea5',
    archetype: 'Explorateur·rice',
    summary: 'Tu aimes comprendre, chercher et résoudre des énigmes.',
    desc: 'Tu poses des questions, tu aimes les sciences, la logique et les enquêtes.',
  },
  A: {
    key: 'A',
    label: 'Créer & imaginer',
    short: 'Créatif·ve',
    color: '#a8558f',
    archetype: 'Créatif·ve',
    summary: 'Tu aimes imaginer, t’exprimer et créer des choses nouvelles.',
    desc: 'Tu as des idées plein la tête. Dessin, écriture, musique, vidéo ou design : tu aimes donner forme à tes idées.',
  },
  S: {
    key: 'S',
    label: 'Aider & accompagner',
    short: 'Humain',
    color: '#2c9272',
    archetype: 'Aidant·e',
    summary: 'Tu aimes écouter, aider et prendre soin des autres.',
    desc: 'Tu es attentif·ve aux autres. Expliquer, soigner, accompagner te donne de l’énergie.',
  },
  E: {
    key: 'E',
    label: 'Convaincre & diriger',
    short: 'Meneur·se',
    color: '#c98a1e',
    archetype: 'Meneur·se',
    summary: 'Tu aimes convaincre, organiser des projets et emmener les autres.',
    desc: 'Tu prends facilement ta place dans un groupe. Vendre, défendre une idée ou piloter un projet te motive.',
  },
  C: {
    key: 'C',
    label: 'Organiser & gérer',
    short: 'Méthodique',
    color: '#5b6c8f',
    archetype: 'Organisateur·rice',
    summary: 'Tu aimes la méthode, les chiffres et les choses bien rangées.',
    desc: 'Tu es fiable et rigoureux·se. Planifier, classer et suivre des règles précises te rassure.',
  },
};

export const DIM_ORDER = ['R', 'I', 'A', 'S', 'E', 'C'];

// Poids RIASEC de chaque métier (1 à 3)
const METIERS_BASE = [
  // R — concret
  {
    id: 'mecanicien',
    nom: 'Mécanicien·ne automobile',
    emoji: '🚗',
    riasec: { R: 3, I: 1, C: 1 },
    pitch: 'Diagnostiquer et réparer des voitures, des motos ou des poids lourds.',
    apres: 'CAP ou Bac pro Métiers de l’automobile, puis BTS.',
  },
  {
    id: 'menuisier',
    nom: 'Menuisier·ère',
    emoji: '🪚',
    riasec: { R: 3, A: 1, C: 1 },
    pitch: 'Fabriquer et poser des meubles, des fenêtres et des structures en bois.',
    apres: 'CAP Menuisier, Bac pro Menuiserie.',
  },
  {
    id: 'electricien',
    nom: 'Électricien·ne',
    emoji: '⚡',
    riasec: { R: 3, I: 1, C: 1 },
    pitch: 'Installer, entretenir et réparer des réseaux et des équipements électriques.',
    apres: 'CAP ou Bac pro Métiers de l’électricité.',
  },
  {
    id: 'cuisinier',
    nom: 'Cuisinier·ère',
    emoji: '👨‍🍳',
    riasec: { R: 2, A: 2, E: 1 },
    pitch: 'Créer des plats, travailler les produits et gérer le service en cuisine.',
    apres: 'CAP Cuisine, Bac pro Cuisine.',
  },
  {
    id: 'paysagiste',
    nom: 'Paysagiste',
    emoji: '🌳',
    riasec: { R: 2, A: 2, I: 1 },
    pitch: 'Créer et entretenir des jardins et des espaces verts.',
    apres: 'Bac pro Aménagements paysagers, BTS.',
  },
  {
    id: 'maintenance',
    nom: 'Technicien·ne de maintenance',
    emoji: '🏭',
    riasec: { R: 3, I: 2, C: 1 },
    pitch: 'Prévenir les pannes et réparer les machines d’une usine.',
    apres: 'Bac pro Maintenance, BTS Maintenance.',
  },
  {
    id: 'pompier',
    nom: 'Pompier·ère',
    emoji: '🚒',
    riasec: { R: 2, S: 2, E: 1 },
    pitch: 'Secourir, protéger les personnes et intervenir sur les incendies.',
    apres: 'Recrutement après le bac ou la 3ème (JSP), concours.',
  },
  // I — comprendre
  {
    id: 'ingenieur',
    nom: 'Ingénieur·e',
    emoji: '🏗️',
    riasec: { I: 3, R: 2, C: 1 },
    pitch: 'Concevoir et améliorer des produits, des bâtiments ou des systèmes.',
    apres: 'Bac général (Maths, PC, SI ou NSI), puis école d’ingénieur.',
  },
  {
    id: 'medecin',
    nom: 'Médecin',
    emoji: '🩺',
    riasec: { I: 3, S: 2 },
    pitch: 'Examiner, diagnostiquer et soigner les patients.',
    apres: 'Bac général (Maths, PC, SVT), puis PASS / LAS.',
  },
  {
    id: 'labo',
    nom: 'Technicien·ne de laboratoire',
    emoji: '🧫',
    riasec: { I: 3, R: 2, C: 1 },
    pitch: 'Réaliser des analyses et des expériences pour la recherche ou la santé.',
    apres: 'Bac techno STL, BTS ou BUT.',
  },
  {
    id: 'dev',
    nom: 'Développeur·se web',
    emoji: '💻',
    riasec: { I: 3, A: 1, R: 1 },
    pitch: 'Créer des sites et des applications avec du code.',
    apres: 'Bac général (Maths, NSI), STI2D, puis BTS SIO ou BUT.',
  },
  {
    id: 'chercheur',
    nom: 'Chercheur·se',
    emoji: '🔭',
    riasec: { I: 3, R: 1, C: 1 },
    pitch: 'Poser des questions et chercher de nouvelles connaissances.',
    apres: 'Bac général, licence, master, doctorat.',
  },
  {
    id: 'veterinaire',
    nom: 'Vétérinaire',
    emoji: '🐾',
    riasec: { I: 3, S: 2, R: 1 },
    pitch: 'Soigner les animaux et conseiller leurs propriétaires.',
    apres: 'Bac général (Maths, PC, SVT), puis concours.',
  },
  {
    id: 'data',
    nom: 'Analyste de données',
    emoji: '📈',
    riasec: { I: 3, C: 2, E: 1 },
    pitch: 'Trouver des tendances dans des données pour aider à décider.',
    apres: 'Bac général (Maths, NSI, SES), puis licence ou école.',
  },
  // A — créer
  {
    id: 'graphiste',
    nom: 'Graphiste',
    emoji: '🎨',
    riasec: { A: 3, I: 1, E: 1 },
    pitch: 'Créer des logos, des affiches et des identités visuelles.',
    apres: 'Bac STD2A, BTS Design graphique.',
  },
  {
    id: 'architecte',
    nom: 'Architecte',
    emoji: '📐',
    riasec: { A: 2, I: 2, R: 2 },
    pitch: 'Imaginer et dessiner des bâtiments et des espaces.',
    apres: 'Bac général ou STD2A, puis école d’architecture.',
  },
  {
    id: 'video',
    nom: 'Monteur·se vidéo',
    emoji: '🎬',
    riasec: { A: 3, R: 1, I: 1 },
    pitch: 'Raconter une histoire avec des images et du son.',
    apres: 'Bac général ou techno, BTS Audiovisuel.',
  },
  {
    id: 'musicien',
    nom: 'Musicien·ne',
    emoji: '🎸',
    riasec: { A: 3, E: 1, R: 1 },
    pitch: 'Composer, jouer et faire vivre la musique.',
    apres: 'Bac S2TMD, conservatoire, écoles de musique.',
  },
  {
    id: 'journaliste',
    nom: 'Journaliste',
    emoji: '📰',
    riasec: { A: 3, I: 2, E: 1 },
    pitch: 'Chercher l’information et la raconter avec des mots, des images ou du son.',
    apres: 'Bac général (HLP, LLCER, HGGSP), licence, école de journalisme.',
  },
  {
    id: 'designer',
    nom: 'Designer produit',
    emoji: '🪑',
    riasec: { A: 2, R: 2, I: 2 },
    pitch: 'Imaginer des objets à la fois beaux et pratiques.',
    apres: 'Bac STD2A, puis BTS ou école de design.',
  },
  {
    id: 'styliste',
    nom: 'Styliste / Créateur·rice de mode',
    emoji: '🧵',
    riasec: { A: 3, R: 2, E: 1 },
    pitch: 'Dessiner et fabriquer des vêtements et des collections.',
    apres: 'Bac STD2A, BTS Métiers de la mode.',
  },
  // S — aider
  {
    id: 'infirmier',
    nom: 'Infirmier·ère',
    emoji: '💉',
    riasec: { S: 3, I: 1, R: 1 },
    pitch: 'Soigner les patients et les accompagner au quotidien.',
    apres: 'Bac général, ST2S ou Bac pro ASSP, puis IFSI.',
  },
  {
    id: 'enseignant',
    nom: 'Enseignant·e',
    emoji: '👩‍🏫',
    riasec: { S: 3, E: 1, I: 1 },
    pitch: 'Transmettre des savoirs et aider les élèves à progresser.',
    apres: 'Bac général, licence, concours de professorat.',
  },
  {
    id: 'educateur',
    nom: 'Éducateur·rice spécialisé·e',
    emoji: '🧸',
    riasec: { S: 3, E: 1, A: 1 },
    pitch: 'Accompagner des enfants ou des adultes en difficulté.',
    apres: 'Bac général ou ST2S, puis diplôme d’État.',
  },
  {
    id: 'aide-soignant',
    nom: 'Aide-soignant·e',
    emoji: '🛏️',
    riasec: { S: 3, R: 1, C: 1 },
    pitch: 'Prendre soin des patients et les aider dans les gestes du quotidien.',
    apres: 'Bac pro ASSP ou Bac général, puis formation aide-soignant.',
  },
  {
    id: 'assistant-social',
    nom: 'Assistant·e social·e',
    emoji: '🏠',
    riasec: { S: 3, C: 1, I: 1 },
    pitch: 'Écouter les personnes et les aider à trouver des solutions.',
    apres: 'Bac général ou ST2S, puis diplôme d’État.',
  },
  {
    id: 'psy',
    nom: 'Psychologue',
    emoji: '🧠',
    riasec: { S: 3, I: 2 },
    pitch: 'Écouter et accompagner les personnes dans leurs difficultés.',
    apres: 'Bac général, licence de psychologie, master.',
  },
  {
    id: 'kine',
    nom: 'Kinésithérapeute',
    emoji: '💪',
    riasec: { S: 3, R: 2, I: 1 },
    pitch: 'Aider les patients à retrouver leurs mouvements grâce à des exercices.',
    apres: 'Bac général (Maths, PC, SVT) ou ST2S, puis IFMK.',
  },
  // E — convaincre
  {
    id: 'commercial',
    nom: 'Commercial·e',
    emoji: '🤝',
    riasec: { E: 3, S: 1, C: 1 },
    pitch: 'Vendre des produits ou des services et construire une relation client.',
    apres: 'Bac STMG ou Bac général (SES, Maths), BTS NDRC.',
  },
  {
    id: 'chef-projet',
    nom: 'Chef·fe de projet',
    emoji: '🧭',
    riasec: { E: 3, C: 2, I: 1 },
    pitch: 'Organiser, planifier et coordonner un projet et son équipe.',
    apres: 'Bac général ou STMG, puis licence ou école.',
  },
  {
    id: 'entrepreneur',
    nom: 'Entrepreneur·se',
    emoji: '💡',
    riasec: { E: 3, A: 1, C: 1 },
    pitch: 'Créer son entreprise et développer une idée.',
    apres: 'Bac général ou STMG, puis expérience + formations.',
  },
  {
    id: 'avocat',
    nom: 'Avocat·e',
    emoji: '⚖️',
    riasec: { E: 3, I: 2, A: 1 },
    pitch: 'Défendre les intérêts de ses clients et expliquer la loi.',
    apres: 'Bac général (HGGSP, SES, HLP), licence de droit, master.',
  },
  {
    id: 'communication',
    nom: 'Chargé·e de communication',
    emoji: '📣',
    riasec: { E: 2, A: 2, S: 1 },
    pitch: 'Faire connaître une marque, une idée ou un événement.',
    apres: 'Bac général (SES, LLCER, HLP) ou STMG, BTS Com.',
  },
  {
    id: 'hotelier',
    nom: 'Hôtelier·ère / Restaurateur·rice',
    emoji: '🏨',
    riasec: { E: 2, R: 2, S: 1 },
    pitch: 'Accueillir des clients et gérer un établissement ou un restaurant.',
    apres: 'Bac techno STHR, BTS Hôtellerie-restauration.',
  },
  // C — organiser
  {
    id: 'comptable',
    nom: 'Comptable',
    emoji: '🧾',
    riasec: { C: 3, I: 1, E: 1 },
    pitch: 'Tenir les comptes et vérifier les chiffres d’une entreprise.',
    apres: 'Bac STMG (CFE), puis BTS Comptabilité.',
  },
  {
    id: 'assistant-direction',
    nom: 'Assistant·e de direction',
    emoji: '📋',
    riasec: { C: 3, E: 1, S: 1 },
    pitch: 'Organiser l’agenda, les réunions et les informations d’un responsable.',
    apres: 'Bac STMG, Bac pro AGOrA, BTS Support à l’action managériale.',
  },
  {
    id: 'banquier',
    nom: 'Conseiller·ère bancaire',
    emoji: '🏦',
    riasec: { C: 2, E: 2, S: 1 },
    pitch: 'Conseiller les clients et gérer leurs comptes et leurs projets.',
    apres: 'Bac STMG ou général, BTS Banque.',
  },
  {
    id: 'logisticien',
    nom: 'Logisticien·ne',
    emoji: '📦',
    riasec: { C: 2, R: 1, E: 1 },
    pitch: 'Organiser le transport et le stockage des marchandises.',
    apres: 'Bac pro Logistique, BTS Transport.',
  },
  {
    id: 'gestionnaire',
    nom: 'Gestionnaire administratif·ve',
    emoji: '🗃️',
    riasec: { C: 3, S: 1 },
    pitch: 'Gérer des dossiers, des courriers et des données avec rigueur.',
    apres: 'Bac pro AGOrA, Bac STMG, BTS.',
  },
];

// On ajoute à chaque métier son salaire indicatif, son quotidien et son témoignage.
export const METIERS = METIERS_BASE.map((job) => ({
  ...job,
  ...METIER_DETAILS[job.id],
  temoignage: TEMOIGNAGES_METIERS[job.id],
}));

export function metierById(id) {
  return METIERS.find((job) => job.id === id) || null;
}

// Dimension dominante d'un métier (sert à filtrer l'explorateur).
export function metierDomaine(job) {
  return DIM_ORDER.reduce(
    (best, key) => ((job.riasec[key] || 0) > (job.riasec[best] || 0) ? key : best),
    DIM_ORDER[0]
  );
}

// Nom sans forme genrée, pour la recherche Onisep.
export function metierSearchName(job) {
  return job.nom
    .split('/')[0]
    .replace(/·\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function metierLinks(job) {
  return [
    {
      labelKey: 'donnees.liensMetier.onisep',
      url: `https://www.onisep.fr/recherche?context=metier&text=${encodeURIComponent(metierSearchName(job))}`,
    },
    {
      labelKey: 'donnees.liensMetier.formations',
      url: 'https://www.onisep.fr/formation',
    },
  ];
}

// Retrouve une filière aimée (toutes voies confondues) à partir de son id.
export function findPack(id) {
  const groupes = [
    { packs: PACKS_GENERAL, voie: 'general', voieLabel: 'Lycée général' },
    { packs: PACKS_TECHNO, voie: 'techno', voieLabel: 'Lycée technologique' },
    { packs: PACKS_PRO, voie: 'pro', voieLabel: 'Lycée professionnel / CAP' },
  ];
  for (const groupe of groupes) {
    const pack = groupe.packs.find((item) => item.id === id);
    if (pack) return { pack, voie: groupe.voie, voieLabel: groupe.voieLabel };
  }
  return null;
}

// Filières du lycée général : les 3 enseignements de spécialité
export const PACKS_GENERAL = [
  {
    id: 'sciences-ingenierie',
    nom: 'Sciences, maths & ingénierie',
    tagline: 'Pour comprendre le monde et concevoir des solutions.',
    dims: { I: 3, R: 2, C: 1 },
    specs: ['Mathématiques', 'Physique-Chimie', 'Sciences de l’ingénieur (ou NSI)'],
    examples: 'Ingénieur·e, architecte, technicien·ne, chercheur·se',
    subjects: ['maths', 'sciences', 'techno', 'info'],
  },
  {
    id: 'sante-vivant',
    nom: 'Santé & vivant',
    tagline: 'Pour soigner, comprendre le corps et la nature.',
    dims: { I: 2, S: 2, R: 1 },
    specs: ['Mathématiques', 'Physique-Chimie', 'Sciences de la vie et de la Terre (SVT)'],
    examples: 'Médecin, infirmier·ère, kinésithérapeute, vétérinaire',
    subjects: ['sciences', 'maths'],
  },
  {
    id: 'numerique',
    nom: 'Numérique & données',
    tagline: 'Pour coder, analyser et créer avec le numérique.',
    dims: { I: 3, R: 1, A: 1, C: 1 },
    specs: ['Mathématiques', 'Numérique et sciences informatiques (NSI)', 'Physique-Chimie (ou SES)'],
    examples: 'Développeur·se, data analyst, expert·e en cybersécurité',
    subjects: ['maths', 'info', 'techno'],
  },
  {
    id: 'eco-droit',
    nom: 'Économie, gestion & droit',
    tagline: 'Pour comprendre les entreprises et la société.',
    dims: { E: 2, C: 2, I: 1 },
    specs: ['Sciences économiques et sociales (SES)', 'Mathématiques', 'Histoire-géo, géopolitique et sciences politiques (HGGSP)'],
    examples: 'Avocat·e, chef·fe de projet, conseiller·ère bancaire, entrepreneur·se',
    subjects: ['francais', 'histoire', 'maths', 'langues'],
  },
  {
    id: 'lettres-langues',
    nom: 'Lettres, langues & communication',
    tagline: 'Pour lire, écrire, parler et transmettre.',
    dims: { A: 2, S: 1, E: 1 },
    specs: ['Humanités, littérature et philosophie (HLP)', 'Langues, littératures et cultures étrangères (LLCER)', 'Anglais monde contemporain (AMC) ou HGGSP'],
    examples: 'Journaliste, traducteur·rice, enseignant·e, chargé·e de communication',
    subjects: ['francais', 'langues', 'histoire'],
  },
  {
    id: 'arts-design',
    nom: 'Arts, design & architecture',
    tagline: 'Pour créer, dessiner et imaginer des espaces.',
    dims: { A: 3, R: 1, I: 1 },
    specs: ['Arts plastiques', 'HLP ou LLCER', 'Option arts (ou Sciences de l’ingénieur)'],
    examples: 'Graphiste, designer, architecte, styliste',
    subjects: ['arts', 'francais', 'techno', 'musique'],
  },
  {
    id: 'sport-sante',
    nom: 'Sport, santé & corps',
    tagline: 'Pour bouger, transmettre et prendre soin.',
    dims: { R: 2, S: 2, E: 1 },
    specs: ['SVT', 'Physique-Chimie', 'Option EPS (EPPCS) ou Maths'],
    examples: 'Enseignant·e d’EPS, kinésithérapeute, coach, pompier',
    subjects: ['eps', 'sciences'],
  },
  {
    id: 'sciences-humaines',
    nom: 'Sciences humaines & société',
    tagline: 'Pour comprendre les personnes et le monde dans lequel on vit.',
    dims: { S: 2, I: 1, A: 1 },
    specs: ['Sciences économiques et sociales (SES)', 'HGGSP', 'HLP'],
    examples: 'Psychologue, éducateur·rice, assistant·e social·e, chercheur·se',
    subjects: ['histoire', 'francais', 'eps'],
  },
];

// Filières technologiques (1ère et 2de techno)
export const PACKS_TECHNO = [
  {
    id: 'stmg',
    nom: 'STMG',
    full: 'Sciences et technologies du management et de la gestion',
    dims: { E: 3, C: 2, S: 1 },
    desc: 'Gestion, commerce, droit, ressources humaines : des études concrètes tournées vers l’entreprise.',
    examples: 'Commercial·e, comptable, chef·fe de projet, entrepreneur·se',
    subjects: ['maths', 'langues', 'francais'],
  },
  {
    id: 'sti2d',
    nom: 'STI2D',
    full: 'Sciences et technologies de l’industrie et du développement durable',
    dims: { R: 2, I: 3, C: 1 },
    desc: 'Énergie, mécanique, électronique, numérique : pour concevoir et tester des objets techniques.',
    examples: 'Technicien·ne, ingénieur·e, développeur·se, expert·e en énergies',
    subjects: ['sciences', 'techno', 'maths', 'info'],
  },
  {
    id: 'st2s',
    nom: 'ST2S',
    full: 'Sciences et technologies de la santé et du social',
    dims: { S: 3, I: 1, C: 1 },
    desc: 'Santé, social, biologie : pour travailler auprès des personnes et dans le soin.',
    examples: 'Infirmier·ère, éducateur·rice, assistant·e social·e, aide-soignant·e',
    subjects: ['sciences', 'eps'],
  },
  {
    id: 'stl',
    nom: 'STL',
    full: 'Sciences et technologies de laboratoire',
    dims: { I: 3, R: 2, C: 1 },
    desc: 'Expériences, chimie, biologie : pour travailler en laboratoire ou dans les sciences.',
    examples: 'Technicien·ne de laboratoire, chercheur·se, métiers de la santé',
    subjects: ['sciences', 'maths'],
  },
  {
    id: 'std2a',
    nom: 'STD2A',
    full: 'Sciences et technologies du design et des arts appliqués',
    dims: { A: 3, R: 2, I: 1 },
    desc: 'Design, mode, espace, communication visuelle : pour créer de façon appliquée.',
    examples: 'Graphiste, designer, styliste, architecte d’intérieur',
    subjects: ['arts', 'techno', 'francais'],
  },
  {
    id: 'sthr',
    nom: 'STHR',
    full: 'Sciences et technologies de l’hôtellerie et de la restauration',
    dims: { E: 2, S: 1, R: 2 },
    desc: 'Cuisine, service, accueil, gestion : pour les métiers de l’hôtellerie et de la restauration.',
    examples: 'Cuisinier·ère, hôtelier·ère, manager de restaurant',
    subjects: ['francais', 'langues', 'eps'],
  },
  {
    id: 's2tmd',
    nom: 'S2TMD',
    full: 'Sciences et technologies du théâtre, de la musique et de la danse',
    dims: { A: 3, R: 1, S: 1 },
    desc: 'Pour les élèves qui pratiquent déjà sérieusement la musique, la danse ou le théâtre.',
    examples: 'Musicien·ne, artiste de scène, professeur·e de musique',
    subjects: ['musique', 'arts'],
  },
  {
    id: 'stav',
    nom: 'STAV',
    full: 'Sciences et technologies de l’agronomie et du vivant',
    dims: { R: 2, I: 1, S: 1 },
    desc: 'Agriculture, animaux, environnement : en lycée agricole.',
    examples: 'Paysagiste, technicien·ne agricole, vétérinaire (par la suite)',
    subjects: ['sciences', 'eps', 'techno'],
  },
];

// Familles de métiers du lycée professionnel / CAP
export const PACKS_PRO = [
  {
    id: 'industrie',
    nom: 'Industrie & maintenance',
    dims: { R: 3, I: 1, C: 1 },
    desc: 'Fabriquer, assembler, entretenir et réparer des machines ou des produits.',
    examples: 'Technicien·ne de maintenance, opérateur·rice, chaudronnier·ère',
    subjects: ['techno', 'sciences', 'maths'],
  },
  {
    id: 'batiment',
    nom: 'Bâtiment & travaux publics',
    dims: { R: 3, C: 1, I: 1 },
    desc: 'Construire, rénover et aménager des bâtiments et des routes.',
    examples: 'Menusier·ère, électricien·ne, maçon·ne, plombier·ère',
    subjects: ['techno', 'maths', 'eps'],
  },
  {
    id: 'numerique-pro',
    nom: 'Numérique & électronique',
    dims: { R: 2, I: 2, A: 1 },
    desc: 'Installer, réparer et faire fonctionner des équipements numériques.',
    examples: 'Technicien·ne informatique, électricien·ne, installateur·rice réseau',
    subjects: ['info', 'techno', 'maths', 'sciences'],
  },
  {
    id: 'auto',
    nom: 'Automobile & transport',
    dims: { R: 3, C: 1, I: 1 },
    desc: 'Réparer des véhicules ou organiser le transport et la logistique.',
    examples: 'Mécanicien·ne, carrossier·ère, conducteur·rice, logisticien·ne',
    subjects: ['techno', 'maths', 'eps'],
  },
  {
    id: 'sante-social-pro',
    nom: 'Santé, social & service à la personne',
    dims: { S: 3, R: 1, C: 1 },
    desc: 'Aider les personnes au quotidien : enfants, patients, personnes âgées.',
    examples: 'Aide-soignant·e, auxiliaire de puériculture, aide à domicile',
    subjects: ['eps', 'sciences', 'francais'],
  },
  {
    id: 'commerce',
    nom: 'Commerce, vente & accueil',
    dims: { E: 3, S: 1, C: 1 },
    desc: 'Accueillir, conseiller et vendre des produits ou des services.',
    examples: 'Vendeur·se, employé·e de libre-service, hôte·sse d’accueil',
    subjects: ['langues', 'francais', 'maths'],
  },
  {
    id: 'gestion-pro',
    nom: 'Gestion, administration & logistique',
    dims: { C: 3, E: 1, R: 1 },
    desc: 'Organiser des dossiers, des stocks et des flux avec méthode.',
    examples: 'Agent·e administratif·ve, gestionnaire de stocks, magasinier·ère',
    subjects: ['maths', 'francais', 'info'],
  },
  {
    id: 'hotellerie-pro',
    nom: 'Hôtellerie, restauration & tourisme',
    dims: { R: 2, E: 2, A: 1 },
    desc: 'Cuisiner, servir et accueillir des clients dans la restauration ou l’hôtellerie.',
    examples: 'Cuisinier·ère, serveur·se, barman, réceptionniste',
    subjects: ['langues', 'francais', 'eps'],
  },
  {
    id: 'agriculture',
    nom: 'Agriculture, nature & animaux',
    dims: { R: 2, S: 1, I: 1 },
    desc: 'Travailler avec les animaux, les plantes et l’environnement.',
    examples: 'Paysagiste, soigneur·se animalier·ère, technicien·ne agricole',
    subjects: ['sciences', 'eps', 'techno'],
  },
  {
    id: 'artisanat',
    nom: 'Métiers d’art, mode & artisanat',
    dims: { A: 3, R: 2, E: 1 },
    desc: 'Créer et fabriquer à la main : vêtements, objets, décoration.',
    examples: 'Styliste, tapissier·ère, ébéniste, pâtissier·ère',
    subjects: ['arts', 'techno', 'francais'],
  },
];
