#!/usr/bin/env node
// Vérifie les sites web des lycées de l'Annuaire de l'éducation et écrit la
// liste des hôtes injoignables dans src/data/sites-morts.json.
// Usage : npm run verifier-sites
//
// Un hôte est retenu comme « mort » quand toutes ses adresses testées échouent
// (délai dépassé, erreur réseau, HTTP 404/410 ou 5xx). Les réponses 401, 403
// et 429 sont ignorées : elles viennent souvent d'un pare-feu anti-robots, pas
// d'un site fermé.

import { writeFile } from 'node:fs/promises';

const ECOLE_API =
  'https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-annuaire-education/records';
const FICHIER_SORTIE = new URL('../src/data/sites-morts.json', import.meta.url);
const DELAI_MS = 8000;
// Au-delà, une partie des connexions simultanées est coupée par le réseau.
const PARALLELES = 10;
const AGENT = 'Mozilla/5.0 (compatible; MissionDemain/1.0; verification des sites de lycees)';
const WHERE = 'type_etablissement="Lycée" AND web IS NOT NULL';

async function chargerLycees() {
  const lycees = [];
  let offset = 0;
  while (true) {
    const params = new URLSearchParams({
      where: WHERE,
      select: 'identifiant_de_l_etablissement,web',
      order_by: 'identifiant_de_l_etablissement',
      limit: '100',
      offset: String(offset),
    });
    const reponse = await fetch(`${ECOLE_API}?${params}`);
    if (!reponse.ok) throw new Error(`Annuaire de l'éducation : HTTP ${reponse.status}`);
    const donnees = await reponse.json();
    const resultats = donnees.results || [];
    lycees.push(...resultats);
    offset += resultats.length;
    if (resultats.length < 100 || offset >= (donnees.total_count || 0)) break;
  }
  const vus = new Set();
  const urls = [];
  for (const lycee of lycees) {
    const id = lycee.identifiant_de_l_etablissement;
    if (!id || vus.has(id)) continue;
    const web = String(lycee.web || '').trim();
    if (!web) continue;
    vus.add(id);
    urls.push(web);
  }
  return urls;
}

function adresseComplete(web) {
  return /^https?:\/\//i.test(web) ? web : `https://${web}`;
}

function hoteNormalise(url) {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

async function verifier(url) {
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), DELAI_MS);
  try {
    const reponse = await fetch(url, {
      redirect: 'follow',
      signal: controleur.signal,
      headers: { 'User-Agent': AGENT, Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
    });
    try {
      await reponse.body?.cancel();
    } catch {
      /* corps déjà fermé */
    }
    if (reponse.status < 400) return 'ok';
    if (reponse.status === 401 || reponse.status === 403 || reponse.status === 429) return 'bloque';
    if (reponse.status === 404 || reponse.status === 410 || reponse.status >= 500) return 'mort';
    return 'incertain';
  } catch {
    return 'mort';
  } finally {
    clearTimeout(minuteur);
  }
}

async function verifierTout(urls) {
  const etats = new Array(urls.length);
  let suivant = 0;
  let termines = 0;
  async function travail() {
    while (suivant < urls.length) {
      const i = suivant++;
      // Filet de sécurité : certaines connexions lentes ignorent l'abandon.
      const delaiDepasse = new Promise((resolve) => setTimeout(() => resolve('mort'), DELAI_MS + 2500));
      etats[i] = await Promise.race([verifier(urls[i]), delaiDepasse]);
      termines += 1;
      if (termines % 250 === 0 || termines === urls.length) {
        console.log(`progression ${termines} / ${urls.length}`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(PARALLELES, urls.length) }, travail));
  return etats;
}

const urls = await chargerLycees();
console.log(`${urls.length} adresses de sites à vérifier…`);
const debut = Date.now();
const etats = await verifierTout(urls.map(adresseComplete));

const parHote = new Map();
urls.forEach((web, i) => {
  const hote = hoteNormalise(adresseComplete(web));
  if (!hote) return;
  if (!parHote.has(hote)) parHote.set(hote, []);
  parHote.get(hote).push(etats[i]);
});

const hotesMorts = [...parHote]
  .filter(([, liste]) => liste.length > 0 && liste.every((etat) => etat === 'mort'))
  .map(([hote]) => hote)
  .sort();

const compte = (etat) => etats.filter((x) => x === etat).length;
console.log(
  `Résultat : ${compte('ok')} joignables, ${compte('mort')} injoignables, ${compte('bloque')} bloquées, ${compte('incertain')} incertaines (${Math.round((Date.now() - debut) / 1000)} s).`
);
console.log(`${hotesMorts.length} hôtes injoignables retenus sur ${parHote.size}.`);

const donnees = {
  verifieLe: new Date().toISOString().slice(0, 10),
  hotesMorts,
};
await writeFile(FICHIER_SORTIE, `${JSON.stringify(donnees, null, 2)}\n`);
console.log(`Écrit : ${FICHIER_SORTIE.pathname}`);
