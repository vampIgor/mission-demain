import { emptyAnswers } from './orientation.js';
import { emptyGame, normalizeGame } from './game.js';
import { normalizeSavedLycee } from './lycees.js';
import { isLang } from './lang.js';

export const PROFILES_KEY = 'missiondemain:profiles';
export const LAST_PROFILE_KEY = 'missiondemain:last-profile';
export const DEVICE_LANG_KEY = 'missiondemain:lang';
export const MAX_PROFILE_NAME = 24;

export const LYCEE_RADIUS_OPTIONS = [5, 10, 15, 20, 30];
const DEFAULT_LYCEE_PREFS = { address: '', radius: 15 };
export const MAX_QUESTION_LENGTH = 200;
export const MAX_QUESTIONS = 10;

// Langue de l’appareil : sert à l’écran de choix des profils et de langue par
// défaut aux nouveaux profils. Chaque profil garde ensuite la sienne.
export function loadDeviceLang() {
  try {
    const lang = localStorage.getItem(DEVICE_LANG_KEY);
    return isLang(lang) ? lang : 'fr';
  } catch {
    return 'fr';
  }
}

export function saveDeviceLang(lang) {
  if (!isLang(lang)) return;
  try {
    localStorage.setItem(DEVICE_LANG_KEY, lang);
  } catch {
    // stockage indisponible : la langue reste en mémoire
  }
}

// Identifiant du dernier profil ouvert : il est rouvert directement au chargement.
export function loadLastProfileId() {
  try {
    const id = localStorage.getItem(LAST_PROFILE_KEY);
    return typeof id === 'string' && id ? id : null;
  } catch {
    return null;
  }
}

export function saveLastProfileId(profileId) {
  try {
    localStorage.setItem(LAST_PROFILE_KEY, profileId);
  } catch {
    // stockage indisponible : on repasse simplement par la liste des profils
  }
}

export function clearLastProfileId() {
  try {
    localStorage.removeItem(LAST_PROFILE_KEY);
  } catch {
    // stockage indisponible : rien à nettoyer
  }
}

function lyceesKey(profileId) {
  return `missiondemain:lycees:${profileId}`;
}

function savedLyceesKey(profileId) {
  return `missiondemain:lycees-gardes:${profileId}`;
}

function questionsKey(profileId) {
  return `missiondemain:questions:${profileId}`;
}

// Carnet de questions : texte simple, sans espaces en trop, 200 caractères
// maximum par question et 10 questions maximum.
export function cleanQuestions(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((item) => typeof item === 'string')
    .map((item) => item.replace(/\s+/g, ' ').trim().slice(0, MAX_QUESTION_LENGTH))
    .filter(Boolean)
    .slice(0, MAX_QUESTIONS);
}

export function loadQuestions(profileId) {
  try {
    const saved = JSON.parse(localStorage.getItem(questionsKey(profileId)));
    return cleanQuestions(saved);
  } catch {
    return [];
  }
}

export function saveQuestions(profileId, list) {
  try {
    localStorage.setItem(questionsKey(profileId), JSON.stringify(cleanQuestions(list)));
  } catch {
    // stockage indisponible : la liste reste en mémoire
  }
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
    // `null` = étape des matières passée ; un tableau vide = pas encore répondue.
    subjects:
      saved.subjects === null
        ? null
        : Array.isArray(saved.subjects)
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
    lang: isLang(raw.lang) ? raw.lang : loadDeviceLang(),
    answers: normalizeAnswers(raw.answers),
    game: normalizeGame(raw.game),
  };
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
    // stockage illisible ou bloqué : on repart de zéro
  }
  return [];
}

export function saveProfiles(profiles) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify({ version: 1, profiles }));
  } catch {
    // stockage bloqué : les profils restent en mémoire
  }
}

export function createProfile(name, lang) {
  return {
    id: newId(),
    name: cleanProfileName(name),
    lang: isLang(lang) ? lang : loadDeviceLang(),
    answers: emptyAnswers(),
    game: emptyGame(),
  };
}

export function deleteProfileData(profileId) {
  try {
    localStorage.removeItem(lyceesKey(profileId));
    localStorage.removeItem(savedLyceesKey(profileId));
    localStorage.removeItem(questionsKey(profileId));
  } catch {
    // stockage indisponible : rien à nettoyer
  }
}
