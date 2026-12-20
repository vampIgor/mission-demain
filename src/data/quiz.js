export const QUESTIONS = [
  {
    id: 'q1',
    dim: 'R',
    emoji: '🛠️',
    text: 'Réparer, construire ou fabriquer quelque chose avec mes mains.',
  },
  {
    id: 'q2',
    dim: 'I',
    emoji: '🔍',
    text: 'Chercher à comprendre comment fonctionnent les choses, faire des expériences ou des enquêtes.',
  },
  {
    id: 'q3',
    dim: 'A',
    emoji: '🎨',
    text: 'Dessiner, écrire, filmer, jouer de la musique ou imaginer des histoires.',
  },
  {
    id: 'q4',
    dim: 'S',
    emoji: '🤝',
    text: 'Aider quelqu’un, l’écouter, lui expliquer quelque chose ou prendre soin de lui.',
  },
  {
    id: 'q5',
    dim: 'E',
    emoji: '🚀',
    text: 'Organiser un projet, convaincre les autres ou prendre la parole devant un groupe.',
  },
  {
    id: 'q6',
    dim: 'C',
    emoji: '📊',
    text: 'Ranger, planifier, gérer un budget ou faire des tableaux bien propres.',
  },
  {
    id: 'q7',
    dim: 'R',
    emoji: '🔧',
    text: 'Utiliser des outils, des machines ou du matériel technique.',
  },
  {
    id: 'q8',
    dim: 'I',
    emoji: '🧩',
    text: 'Résoudre des problèmes de maths, de logique ou des énigmes.',
  },
  {
    id: 'q9',
    dim: 'A',
    emoji: '🎬',
    text: 'Créer un logo, un site, une affiche ou une vidéo.',
  },
  {
    id: 'q10',
    dim: 'S',
    emoji: '🫶',
    text: 'Travailler avec des enfants, des élèves, des patients ou des personnes âgées.',
  },
  {
    id: 'q11',
    dim: 'E',
    emoji: '🎤',
    text: 'Vendre un produit, défendre une idée ou diriger une équipe.',
  },
  {
    id: 'q12',
    dim: 'C',
    emoji: '🗂️',
    text: 'Suivre des consignes précises, classer des informations ou tenir des comptes.',
  },
];

export const ANSWER_LABELS = [
  { value: 0, label: 'Pas du tout', hint: 'Ça ne me plaît pas' },
  { value: 1, label: 'Un peu', hint: 'De temps en temps' },
  { value: 2, label: 'Ça dépend', hint: 'Ni oui, ni non' },
  { value: 3, label: 'Plutôt oui', hint: 'J’aime bien' },
  { value: 4, label: 'J’adore', hint: 'J’aimerais en faire souvent' },
];

export const SUBJECTS = [
  { id: 'maths', label: 'Mathématiques', emoji: '📐', dims: { I: 3, C: 1 } },
  { id: 'francais', label: 'Français', emoji: '📖', dims: { A: 2, S: 1, C: 1 } },
  { id: 'histoire', label: 'Histoire-géo', emoji: '🗺️', dims: { A: 1, I: 2, S: 1 } },
  { id: 'langues', label: 'Langues vivantes', emoji: '🌍', dims: { A: 1, E: 2, S: 1 } },
  { id: 'sciences', label: 'Sciences (PC / SVT)', emoji: '🔬', dims: { I: 3, R: 1 } },
  { id: 'techno', label: 'Technologie', emoji: '⚙️', dims: { R: 2, I: 2, A: 1 } },
  { id: 'arts', label: 'Arts plastiques', emoji: '🖌️', dims: { A: 3, R: 1 } },
  { id: 'musique', label: 'Musique', emoji: '🎵', dims: { A: 3 } },
  { id: 'eps', label: 'EPS', emoji: '🏃', dims: { R: 2, S: 1, E: 1 } },
  { id: 'info', label: 'Informatique / codage', emoji: '💻', dims: { I: 2, R: 1, A: 1, C: 1 } },
];

export const VOIE_PREFS = [
  {
    id: 'general',
    emoji: '📚',
    label: 'Lycée général',
    desc: 'Des matières générales, et 3 enseignements de spécialité à choisir en 1ère.',
  },
  {
    id: 'techno',
    emoji: '🧪',
    label: 'Lycée technologique',
    desc: 'Des enseignement concrets et appliqués : STMG, STI2D, ST2S, STD2A…',
  },
  {
    id: 'pro',
    emoji: '🔨',
    label: 'Lycée professionnel ou CAP',
    desc: 'Un métier en tête, avec beaucoup de pratique et des stages.',
  },
  {
    id: 'unsure',
    emoji: '🤷',
    label: 'Je ne sais pas encore',
    desc: 'C’est normal ! On regarde ensemble ce qui pourrait te convenir.',
  },
];
