import fr from '../i18n/fr.js';
import en from '../i18n/en.js';
import es from '../i18n/es.js';
import it from '../i18n/it.js';
import pt from '../i18n/pt.js';
import de from '../i18n/de.js';

// Langues proposées : le français par défaut, puis 5 traductions.
export const LANGUAGES = [
  { id: 'fr', label: 'Français', locale: 'fr-FR' },
  { id: 'en', label: 'English', locale: 'en-GB' },
  { id: 'es', label: 'Español', locale: 'es-ES' },
  { id: 'it', label: 'Italiano', locale: 'it-IT' },
  { id: 'pt', label: 'Português', locale: 'pt-PT' },
  { id: 'de', label: 'Deutsch', locale: 'de-DE' },
];

export const DEFAULT_LANG = 'fr';

const DICTS = { fr, en, es, it, pt, de };

export function isLang(id) {
  return LANGUAGES.some((item) => item.id === id);
}

export function langLocale(id) {
  const found = LANGUAGES.find((item) => item.id === id);
  return found ? found.locale : 'fr-FR';
}

function lookup(dict, key) {
  return String(key)
    .split('.')
    .reduce(
      (acc, part) => (acc && typeof acc === 'object' && part in acc ? acc[part] : undefined),
      dict
    );
}

// Traduit une clé (« lycees.search.title »). Un texte manquant dans une langue
// retombe sur le français, puis sur la clé elle-même.
// Les variables s'écrivent {nom} ; {count} choisit la forme « one » ou « other ».
export function translate(lang, key, vars) {
  const id = isLang(lang) ? lang : DEFAULT_LANG;
  const dict = DICTS[id] || DICTS[DEFAULT_LANG];
  let entry = lookup(dict, key);
  if (entry == null) entry = lookup(DICTS.fr, key);
  let text = entry;
  if (entry && typeof entry === 'object' && ('one' in entry || 'other' in entry)) {
    const count = vars && vars.count != null ? Number(vars.count) : 1;
    text = count === 1 ? entry.one ?? entry.other : entry.other ?? entry.one;
  }
  if (typeof text !== 'string') return String(key);
  if (vars) {
    text = text.replace(/\{(\w+)\}/g, (match, name) =>
      vars[name] != null ? String(vars[name]) : ''
    );
  }
  return text;
}

export function formatDate(lang, date = new Date(), options) {
  try {
    return new Intl.DateTimeFormat(langLocale(lang), options).format(date);
  } catch {
    return date.toLocaleDateString();
  }
}

export function formatNumber(lang, value, options) {
  try {
    return new Intl.NumberFormat(langLocale(lang), options).format(value);
  } catch {
    return String(value);
  }
}
