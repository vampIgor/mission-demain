import { METIERS } from '../data/metiers.js';

export const XP = {
  quiz: 100,
  metier: 20,
  pack: 25,
  search: 60,
  lycee: 25,
  onisep: 15,
  mission: 20,
  jeu: 20,
};

export const LEVELS = [
  { min: 0, name: 'Curieux·se', emoji: '🌱' },
  { min: 90, name: 'Explorateur·rice', emoji: '🧭' },
  { min: 190, name: 'Pisteur·se', emoji: '🔎' },
  { min: 300, name: 'Décideur·se', emoji: '🎯' },
  { min: 420, name: 'Mission Demain', emoji: '🏆' },
];

export const REQUEST_TARGETS = {
  metiers: 3,
  packs: 2,
  lycees: 2,
  missions: 2,
  jeux: 2,
};

export function emptyGame() {
  return {
    quizDone: false,
    metiers: [],
    packs: [],
    searchDone: false,
    lycees: [],
    onisep: [],
    missions: [],
    jeux: [],
  };
}

export function normalizeGame(saved) {
  if (!saved || typeof saved !== 'object') return emptyGame();
  const toList = (value) => (Array.isArray(value) ? value.filter((item) => typeof item === 'string') : []);
  return {
    quizDone: Boolean(saved.quizDone),
    searchDone: Boolean(saved.searchDone),
    metiers: toList(saved.metiers),
    packs: toList(saved.packs),
    lycees: toList(saved.lycees),
    onisep: toList(saved.onisep),
    missions: toList(saved.missions),
    jeux: toList(saved.jeux),
  };
}

export function xpTotal(game) {
  return (
    (game.quizDone ? XP.quiz : 0) +
    game.metiers.length * XP.metier +
    game.packs.length * XP.pack +
    (game.searchDone ? XP.search : 0) +
    game.lycees.length * XP.lycee +
    game.onisep.length * XP.onisep +
    game.missions.length * XP.mission +
    (game.jeux || []).length * XP.jeu
  );
}

export function levelInfo(xp) {
  let index = 0;
  for (let i = 0; i < LEVELS.length; i += 1) {
    if (xp >= LEVELS[i].min) index = i;
  }
  const current = LEVELS[index];
  const next = LEVELS[index + 1] || null;
  const span = next ? next.min - current.min : 1;
  const progress = next ? Math.min(100, Math.round(((xp - current.min) / span) * 100)) : 100;
  return {
    index,
    name: current.name,
    emoji: current.emoji,
    min: current.min,
    next: next ? next.min : null,
    toNext: next ? next.min - xp : 0,
    progress,
    isMax: !next,
  };
}

export function questList(game) {
  const pct = (value, target) => Math.min(100, Math.round((value / target) * 100));
  const metiers = Math.min(game.metiers.length, REQUEST_TARGETS.metiers);
  const packs = Math.min(game.packs.length, REQUEST_TARGETS.packs);
  const lycees = Math.min(game.lycees.length, REQUEST_TARGETS.lycees);
  const missions = Math.min(game.missions.length, REQUEST_TARGETS.missions);
  const jeux = Math.min((game.jeux || []).length, REQUEST_TARGETS.jeux);

  return [
    {
      id: 'quiz',
      emoji: '🧠',
      title: 'Fais le test de 3 minutes',
      hint: 'Réponds aux questions pour découvrir ton profil.',
      xp: XP.quiz,
      value: game.quizDone ? 1 : 0,
      target: 1,
      progress: pct(game.quizDone ? 1 : 0, 1),
      done: game.quizDone,
      view: game.quizDone ? 'profil' : 'quiz',
      cta: game.quizDone ? 'Voir mon profil' : 'Faire le test',
      short: game.quizDone ? 'Profil' : 'Faire le test',
    },
    {
      id: 'metiers',
      emoji: '💼',
      title: 'Ajoute 3 métiers à tes favoris',
      hint: 'Sur ton profil ou dans Métiers, touche le cœur d’un métier qui te plaît.',
      xp: REQUEST_TARGETS.metiers * XP.metier,
      value: metiers,
      target: REQUEST_TARGETS.metiers,
      progress: pct(metiers, REQUEST_TARGETS.metiers),
      done: metiers >= REQUEST_TARGETS.metiers,
      view: 'metiers',
      cta: 'Explorer les métiers',
      short: 'Explorer',
    },
    {
      id: 'packs',
      emoji: '💛',
      title: 'Repère 2 filières qui te plaisent',
      hint: 'Mets un cœur aux spécialités et familles de métiers qui t’attirent.',
      xp: REQUEST_TARGETS.packs * XP.pack,
      value: packs,
      target: REQUEST_TARGETS.packs,
      progress: pct(packs, REQUEST_TARGETS.packs),
      done: packs >= REQUEST_TARGETS.packs,
      view: 'profil',
      cta: 'Voir les filières',
      short: 'Filières',
    },
    {
      id: 'search',
      emoji: '🗺️',
      title: 'Cherche les lycées autour de toi',
      hint: 'Entre ton code postal ou ton adresse dans l’onglet Lycées.',
      xp: XP.search,
      value: game.searchDone ? 1 : 0,
      target: 1,
      progress: pct(game.searchDone ? 1 : 0, 1),
      done: game.searchDone,
      view: 'lycees',
      cta: 'Chercher un lycée',
      short: 'Chercher',
    },
    {
      id: 'lycees',
      emoji: '📌',
      title: 'Garde 2 lycées dans ta liste',
      hint: 'Clique sur « Garder » sur les lycées qui te tentent.',
      xp: REQUEST_TARGETS.lycees * XP.lycee,
      value: lycees,
      target: REQUEST_TARGETS.lycees,
      progress: pct(lycees, REQUEST_TARGETS.lycees),
      done: lycees >= REQUEST_TARGETS.lycees,
      view: 'lycees',
      cta: 'Voir les lycées',
      short: 'Lycées',
    },
    {
      id: 'jeux',
      emoji: '🎮',
      title: 'Essaie 2 jeux de découverte',
      hint: 'Devine le métier, Vrai ou faux, duel de salaires : choisis ton jeu dans l’onglet Métiers.',
      xp: REQUEST_TARGETS.jeux * XP.jeu,
      value: jeux,
      target: REQUEST_TARGETS.jeux,
      progress: pct(jeux, REQUEST_TARGETS.jeux),
      done: jeux >= REQUEST_TARGETS.jeux,
      view: 'metiers',
      cta: 'Jouer',
      short: 'Jouer',
    },
    {
      id: 'missions',
      emoji: '🎲',
      title: 'Relève 2 missions du dé',
      hint: 'Lance le dé de l’orientation et réussis les défis proposés.',
      xp: REQUEST_TARGETS.missions * XP.mission,
      value: missions,
      target: REQUEST_TARGETS.missions,
      progress: pct(missions, REQUEST_TARGETS.missions),
      done: missions >= REQUEST_TARGETS.missions,
      view: 'quetes',
      cta: 'Lancer le dé',
      short: 'Le dé',
    },
  ];
}

export function badgeList(game, xp) {
  return [
    { id: 'first', emoji: '🌱', label: 'Premier pas', desc: 'Test terminé', test: game.quizDone },
    {
      id: 'explorer',
      emoji: '🧭',
      label: 'Explorateur·rice',
      desc: '3 métiers favoris',
      test: game.metiers.length >= REQUEST_TARGETS.metiers,
    },
    {
      id: 'coeur',
      emoji: '💛',
      label: 'Coup de cœur',
      desc: '2 filières aimées',
      test: game.packs.length >= REQUEST_TARGETS.packs,
    },
    { id: 'chasseur', emoji: '🗺️', label: 'Chasseur·se de lycées', desc: 'Recherche lancée', test: game.searchDone },
    {
      id: 'liste',
      emoji: '📌',
      label: 'Liste prête',
      desc: '2 lycées gardés',
      test: game.lycees.length >= REQUEST_TARGETS.lycees,
    },
    { id: 'des', emoji: '🎲', label: 'Dé lancé', desc: '1 mission réussie', test: game.missions.length >= 1 },
    {
      id: 'joueur',
      emoji: '🎮',
      label: 'Esprit joueur',
      desc: '2 jeux découverts',
      test: (game.jeux || []).length >= REQUEST_TARGETS.jeux,
    },
    { id: 'mission', emoji: '🏆', label: 'Mission Demain', desc: 'Niveau maximum atteint', test: xp >= LEVELS[LEVELS.length - 1].min },
  ].map((badge) => ({ ...badge, unlocked: badge.test }));
}

export function toggleInList(game, key, id) {
  const list = game[key] || [];
  const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  return { ...game, [key]: next };
}

export function addToList(game, key, id) {
  const list = game[key] || [];
  if (list.includes(id)) return game;
  return { ...game, [key]: [...list, id] };
}

export const MISSIONS = [
  {
    id: 'interview',
    emoji: '🎤',
    title: 'Interroge un adulte sur son métier',
    text: 'Demande-lui ce qu’il aime, ce qui est dur, et comment il y est arrivé.',
  },
  {
    id: 'portes-ouvertes',
    emoji: '🚪',
    title: 'Repère une journée portes ouvertes',
    text: 'Cherche la date des portes ouvertes d’un lycée près de chez toi.',
  },
  {
    id: 'entourage',
    emoji: '💬',
    title: 'Demande à 2 proches ce qu’ils savaient en 3ème',
    text: 'Ils avaient peut-être les mêmes doutes que toi.',
  },
  {
    id: 'metier-inconnu',
    emoji: '🕵️',
    title: 'Découvre un métier que tu ne connaissais pas',
    text: 'Regarde le métier tiré par le dé et cherche une info surprenante à son sujet.',
  },
  {
    id: 'prof-principal',
    emoji: '🙋',
    title: 'Prépare une question pour ton prof principal',
    text: 'Écris-la sur ton téléphone ou dans ton carnet avant le prochain cours.',
  },
  {
    id: 'trois-lycees',
    emoji: '🏫',
    title: 'Compare 3 lycées autour de toi',
    text: 'Note celui qui te plaît le plus et pourquoi.',
  },
  {
    id: 'psy-en',
    emoji: '🧑‍🏫',
    title: 'Parle de tes pistes à un adulte qui écoute',
    text: 'Prof principal, psy-EN, CPE ou CIO : pose une question sur ton orientation.',
  },
  {
    id: 'stage',
    emoji: '🛠️',
    title: 'Trouve un métier à observer plus tard',
    text: 'Pense à un stage ou une mini-entreprise dans un domaine qui t’attire.',
  },
  {
    id: 'specs',
    emoji: '📚',
    title: 'Cherche une spécialité liée à ta matière préférée',
    text: 'Sur Onisep ou dans la fiche d’un lycée, regarde quelles spécialités existent.',
  },
  {
    id: 'video',
    emoji: '🎬',
    title: 'Regarde une vidéo sur un métier qui t’intrigue',
    text: 'Un reportage ou un témoignage de 3 minutes suffit.',
  },
  {
    id: 'avocat',
    emoji: '⚖️',
    title: 'Défends une voie qui n’est pas ton premier choix',
    text: 'Trouve un bon argument pour chaque voie : général, techno, pro.',
  },
  {
    id: 'reve',
    emoji: '🌙',
    title: 'Imagine ta journée dans 3 ans',
    text: 'Où es-tu ? Qu’est-ce que tu fais ? Écris-le en 2 phrases.',
  },
];

export function pickMission(doneIds) {
  const done = new Set(doneIds || []);
  const fresh = MISSIONS.filter((mission) => !done.has(mission.id));
  const pool = fresh.length > 0 ? fresh : MISSIONS;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function pickRandomMetier() {
  return METIERS[Math.floor(Math.random() * METIERS.length)];
}
