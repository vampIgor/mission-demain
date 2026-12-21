import sitesMorts from '../data/sites-morts.json';

// Hôtes des sites de lycées injoignables, vérifiés par scripts/verifier-sites-lycees.mjs.
const HOSTS_MORTS = new Set(sitesMorts.hotesMorts);

export const SITE_VERIF_TIMEOUT_MS = 4000;

export function hoteDe(url) {
  try {
    const texte = String(url || '').trim();
    if (!texte) return '';
    const complet = /^https?:\/\//i.test(texte) ? texte : `https://${texte}`;
    return new URL(complet).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function estSiteMort(url) {
  const hote = hoteDe(url);
  return hote !== '' && HOSTS_MORTS.has(hote);
}

// Teste le site sans lire son contenu. « ok » : le serveur répond (même par une
// erreur HTTP). « mort » : pas de réponse dans le délai, ou erreur réseau.
// « inconnu » : le navigateur est hors ligne, ou une page http est testée depuis
// une page https (contenu mixte possible) : on ouvre le lien comme avant.
export async function verifierSiteWeb(url, delaiMs = SITE_VERIF_TIMEOUT_MS) {
  if (typeof fetch !== 'function' || typeof AbortController === 'undefined') return 'inconnu';
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 'inconnu';
  const contenuMixtePossible =
    /^http:\/\//i.test(String(url).trim()) &&
    typeof location !== 'undefined' &&
    location.protocol === 'https:';
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), delaiMs);
  try {
    await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: controleur.signal });
    return 'ok';
  } catch {
    if (controleur.signal.aborted) return 'mort';
    return contenuMixtePossible ? 'inconnu' : 'mort';
  } finally {
    clearTimeout(minuteur);
  }
}
