import { emptyAnswers, isQuizComplete } from './orientation.js';
import { emptyGame, normalizeGame, xpTotal } from './game.js';
import { normalizeSavedLycee } from './lycees.js';

export const PROFILES_KEY = 'cap2de:profiles';
export const MAX_PROFILE_NAME = 24;

export const LYCEE_RADIUS_OPTIONS = [5, 10, 15, 20, 30];
const DEFAULT_LYCEE_PREFS = { address: '', radius: 15 };

// Clés de l'ancienne version (un seul utilisateur) : on les transforme en un
// premier profil pour ne rien perdre.
const LEGACY_KEYS = {
  answers: 'cap2de:v1',
  game: 'cap2de:game',
  lycees: 'cap2de:lycees',
};

function lyceesKey(profileId) {
  return `cap2de:lycees:${profileId}`;
}

function savedLyceesKey(profileId) {
  return `cap2de:lycees-gardes:${profileId}`;
}

// Lycées gardés (nom, adresse, voie...) : utiles pour la page « Mes résultats ».
export function loadSavedLycees(profileId) {
  try {
    const saved = JSON.parse(localStorage.getItem(savedLyceesKey(profileId)));
    if (Array.isArray(saved)) return saved.map(normalizeSavedLycee).filter(Boolean);
  } catch {
    // stockage illisible : liste vide
  }
  return [];
}

export function saveSavedLycees(profileId, list) {
  try {
    localStorage.setItem(savedLyceesKey(profileId), JSON.stringify(list));
  } catch {
    // stockage indisponible : la liste reste en mémoire
  }
}

export function cleanProfileName(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_PROFILE_NAME);
}

export function profileInitial(name) {
  const clean = cleanProfileName(name);
  return clean ? clean.charAt(0).toUpperCase() : '?';
}

export function isNameTaken(profiles, name) {
  const target = cleanProfileName(name).toLowerCase();
  return Boolean(target) && profiles.some((profile) => profile.name.toLowerCase() === target);
}

// Préférences de la recherche de lycées, propres à chaque profil.
export function loadLyceesPrefs(profileId) {
  try {
    const saved = JSON.parse(localStorage.getItem(lyceesKey(profileId)));
    if (saved && typeof saved === 'object') {
      return {
        address: typeof saved.address === 'string' ? saved.address : '',
        radius: LYCEE_RADIUS_OPTIONS.includes(saved.radius)
          ? saved.radius
          : DEFAULT_LYCEE_PREFS.radius,
      };
    }
  } catch {
    // on ignore et on utilise les valeurs par défaut
  }
  return { ...DEFAULT_LYCEE_PREFS };
}

export function saveLyceesPrefs(profileId, prefs) {
  try {
    localStorage.setItem(
      lyceesKey(profileId),
      JSON.stringify({
        address: typeof prefs.address === 'string' ? prefs.address : '',
        radius: LYCEE_RADIUS_OPTIONS.includes(prefs.radius)
          ? prefs.radius
          : DEFAULT_LYCEE_PREFS.radius,
      })
    );
  } catch {
    // stockage indisponible : pas grave
  }
}

function newId() {
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeAnswers(saved) {
  const base = emptyAnswers();
  if (!saved || typeof saved !== 'object') return base;
  const rawQ = saved.q && typeof saved.q === 'object' ? saved.q : {};
  const q = {};
  for (const [key, value] of Object.entries(rawQ)) {
    if (typeof value === 'number' && Number.isFinite(value)) q[key] = value;
  }
  return {
    q,
    subjects: Array.isArray(saved.subjects)
      ? saved.subjects.filter((item) => typeof item === 'string')
      : [],
    voiePref: typeof saved.voiePref === 'string' ? saved.voiePref : null,
  };
}

function normalizeProfile(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const name = cleanProfileName(raw.name);
  if (!name) return null;
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : newId(),
    name,
    answers: normalizeAnswers(raw.answers),
    game: normalizeGame(raw.game),
  };
}

// Lecture seule (pas de suppression des anciennes clés) : l'initialisation peut
// être appelée deux fois en mode strict sans perdre le profil migré.
function migrateLegacy() {
  let rawAnswers = null;
  let rawGame = null;
  let rawLycees = null;
  try {
    rawAnswers = JSON.parse(localStorage.getItem(LEGACY_KEYS.answers));
    rawGame = JSON.parse(localStorage.getItem(LEGACY_KEYS.game));
    rawLycees = localStorage.getItem(LEGACY_KEYS.lycees);
  } catch {
    // données illisibles : on repart de zéro
  }

  const answers = normalizeAnswers(rawAnswers);
  const game = normalizeGame(rawGame);
  const hasData = isQuizComplete(answers) || xpTotal(game) > 0 || Boolean(rawLycees);
  if (!hasData) return [];

  const id = 'p-moi';
  try {
    if (rawLycees && !localStorage.getItem(lyceesKey(id))) {
      localStorage.setItem(lyceesKey(id), rawLycees);
    }
  } catch {
    // stockage bloqué : les préférences de lycées restent globales
  }

  return [
    {
      id,
      name: 'Moi',
      answers,
      game,
    },
  ];
}

export function loadProfiles() {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : parsed?.profiles;
      if (Array.isArray(list)) {
        return list.map(normalizeProfile).filter(Boolean);
      }
    }
  } catch {
    // stockage illisible : on tente la migration
  }
  return migrateLegacy();
}

export function saveProfiles(profiles) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify({ version: 1, profiles }));
    // Une fois les profils enregistrés, les anciennes clés ne servent plus.
    for (const key of Object.values(LEGACY_KEYS)) localStorage.removeItem(key);
  } catch {
    // stockage bloqué : les profils restent en mémoire
  }
}

export function createProfile(name) {
  return {
    id: newId(),
    name: cleanProfileName(name),
    answers: emptyAnswers(),
    game: emptyGame(),
  };
}

export function deleteProfileData(profileId) {
  try {
    localStorage.removeItem(lyceesKey(profileId));
    localStorage.removeItem(savedLyceesKey(profileId));
  } catch {
    // stockage indisponible : rien à nettoyer
  }
}
