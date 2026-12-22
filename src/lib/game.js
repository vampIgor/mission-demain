import { METIERS } from '../data/metiers.js';
import { translate } from './lang.js';

// Traduction par défaut : le français, quand l'appelant ne fournit pas `t`.
const frT = (key) => translate('fr', key);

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
  { min: 0, id: 'curieux', emoji: '🌱' },
  { min: 90, id: 'explorateur', emoji: '🧭' },
  { min: 190, id: 'pisteur', emoji: '🔎' },
  { min: 300, id: 'decideur', emoji: '🎯' },
  { min: 420, id: 'mission', emoji: '🏆' },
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

export function levelInfo(xp, t = frT) {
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
    id: current.id,
    name: t(`donnees.levels.${current.id}`),
    emoji: current.emoji,
    min: current.min,
    next: next ? next.min : null,
    toNext: next ? next.min - xp : 0,
    progress,
    isMax: !next,
  };
}

export function questList(game, t = frT) {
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
      title: t('donnees.quetes.quiz.title'),
      hint: t('donnees.quetes.quiz.hint'),
      xp: XP.quiz,
      value: game.quizDone ? 1 : 0,
      target: 1,
      progress: pct(game.quizDone ? 1 : 0, 1),
      done: game.quizDone,
      view: game.quizDone ? 'profil' : 'quiz',
      cta: game.quizDone ? t('donnees.quetes.quiz.ctaDone') : t('donnees.quetes.quiz.cta'),
      short: game.quizDone ? t('donnees.quetes.quiz.shortDone') : t('donnees.quetes.quiz.short'),
    },
    {
      id: 'metiers',
      emoji: '💼',
      title: t('donnees.quetes.metiers.title'),
      hint: t('donnees.quetes.metiers.hint'),
      xp: REQUEST_TARGETS.metiers * XP.metier,
      value: metiers,
      target: REQUEST_TARGETS.metiers,
      progress: pct(metiers, REQUEST_TARGETS.metiers),
      done: metiers >= REQUEST_TARGETS.metiers,
      view: 'metiers',
      cta: t('donnees.quetes.metiers.cta'),
      short: t('donnees.quetes.metiers.short'),
    },
    {
      id: 'packs',
      emoji: '💛',
      title: t('donnees.quetes.packs.title'),
      hint: t('donnees.quetes.packs.hint'),
      xp: REQUEST_TARGETS.packs * XP.pack,
      value: packs,
      target: REQUEST_TARGETS.packs,
      progress: pct(packs, REQUEST_TARGETS.packs),
      done: packs >= REQUEST_TARGETS.packs,
      view: 'profil',
      cta: t('donnees.quetes.packs.cta'),
      short: t('donnees.quetes.packs.short'),
    },
    {
      id: 'search',
      emoji: '🗺️',
      title: t('donnees.quetes.search.title'),
      hint: t('donnees.quetes.search.hint'),
      xp: XP.search,
      value: game.searchDone ? 1 : 0,
      target: 1,
      progress: pct(game.searchDone ? 1 : 0, 1),
      done: game.searchDone,
      view: 'lycees',
      cta: t('donnees.quetes.search.cta'),
      short: t('donnees.quetes.search.short'),
    },
    {
      id: 'lycees',
      emoji: '📌',
      title: t('donnees.quetes.lycees.title'),
      hint: t('donnees.quetes.lycees.hint'),
      xp: REQUEST_TARGETS.lycees * XP.lycee,
      value: lycees,
      target: REQUEST_TARGETS.lycees,
      progress: pct(lycees, REQUEST_TARGETS.lycees),
      done: lycees >= REQUEST_TARGETS.lycees,
      view: 'lycees',
      cta: t('donnees.quetes.lycees.cta'),
      short: t('donnees.quetes.lycees.short'),
    },
    {
      id: 'jeux',
      emoji: '🎮',
      title: t('donnees.quetes.jeux.title'),
      hint: t('donnees.quetes.jeux.hint'),
      xp: REQUEST_TARGETS.jeux * XP.jeu,
      value: jeux,
      target: REQUEST_TARGETS.jeux,
      progress: pct(jeux, REQUEST_TARGETS.jeux),
      done: jeux >= REQUEST_TARGETS.jeux,
      view: 'metiers',
      cta: t('donnees.quetes.jeux.cta'),
      short: t('donnees.quetes.jeux.short'),
    },
    {
      id: 'missions',
      emoji: '🎲',
      title: t('donnees.quetes.missions.title'),
      hint: t('donnees.quetes.missions.hint'),
      xp: REQUEST_TARGETS.missions * XP.mission,
      value: missions,
      target: REQUEST_TARGETS.missions,
      progress: pct(missions, REQUEST_TARGETS.missions),
      done: missions >= REQUEST_TARGETS.missions,
      view: 'quetes',
      cta: t('donnees.quetes.missions.cta'),
      short: t('donnees.quetes.missions.short'),
    },
  ];
}

export function badgeList(game, xp, t = frT) {
  const badge = (id, emoji, test) => ({
    id,
    emoji,
    label: t(`donnees.badges.${id}.label`),
    desc: t(`donnees.badges.${id}.desc`),
    test,
  });
  return [
    badge('first', '🌱', game.quizDone),
    badge('explorer', '🧭', game.metiers.length >= REQUEST_TARGETS.metiers),
    badge('coeur', '💛', game.packs.length >= REQUEST_TARGETS.packs),
    badge('chasseur', '🗺️', game.searchDone),
    badge('liste', '📌', game.lycees.length >= REQUEST_TARGETS.lycees),
    badge('des', '🎲', game.missions.length >= 1),
    badge('joueur', '🎮', (game.jeux || []).length >= REQUEST_TARGETS.jeux),
    badge('mission', '🏆', xp >= LEVELS[LEVELS.length - 1].min),
  ].map((item) => ({ ...item, unlocked: item.test }));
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
