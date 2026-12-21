#!/usr/bin/env node
// Vérifie les sites web des lycées de l'Annuaire de l'éducation et écrit la
// liste des hôtes injoignables dans src/data/sites-morts.json.
// Usage : npm run verifier-sites
//
// Un hôte est retenu comme « mort » quand toutes ses adresses testées échouent
// (délai dépassé, erreur réseau, HTTP 404/410 ou 5xx). Les réponses 401, 403
// et 429 sont ignorées : elles viennent souvent d'un pare-feu anti-robots, pas
// d'un site fermé.
// Les adresses en délai dépassé ou en erreur réseau sont relancées une fois,
// avec un délai plus long (les sites lents répondent souvent en 5 à 10 s).
// Les hôtes candidats sont ensuite contre-vérifiés : si une de leurs adresses
// répond, ils sont retirés de la liste.
// Option --controler : ne teste que les hôtes de la liste déjà écrite et retire
// ceux qui répondent, en répétant les tours tant qu'il s'en retire (le fichier
// temporaire FICHIER_CONTROLE permet de reprendre après une interruption).
// L'ordre des tests est mélangé à chaque passe : dans l'Annuaire, les lycées
// d'une même académie se suivent et partagent souvent le même serveur ; testés
// en même temps, ils ralentissent et dépassent les délais.

import { appendFile, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ECOLE_API =
  'https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-annuaire-education/records';
const FICHIER_SORTIE = new URL('../src/data/sites-morts.json', import.meta.url);
const DELAI_MS = 8000;
// Second essai : plus long, pour laisser une chance aux sites lents.
const DELAI_REPRISE_MS = 15000;
// Au-delà, une partie des connexions simultanées est coupée par le réseau.
const PARALLELES = 10;
const PAUSE_REPRISE_MS = 1000;
// Mode --controler : nombre maximal de tours de contrôle de la liste existante.
const TOURS_CONTROLE_MAX = 5;
const FICHIER_CONTROLE = join(tmpdir(), 'mission-demain-controle.jsonl');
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

async function verifier(url, delaiMs = DELAI_MS) {
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), delaiMs);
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
    // Délai dépassé ou erreur réseau : à relancer avant de conclure.
    return controleur.signal.aborted ? 'delai' : 'reseau';
  } finally {
    clearTimeout(minuteur);
  }
}

// Filet de sécurité : certaines connexions lentes ignorent l'abandon.
function avecFilet(promesse, delaiMs) {
  let minuteur;
  const filet = new Promise((resolve) => {
    minuteur = setTimeout(() => resolve('delai'), delaiMs + 2500);
  });
  return Promise.race([promesse, filet]).finally(() => clearTimeout(minuteur));
}

function melanger(liste) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

async function verifierLot(adresses, indices, etats, { delaiMs = DELAI_MS, etiquette }) {
  // Mélange : évite d'interroger en même temps les sites d'une même académie.
  const ordre = melanger(indices);
  let suivant = 0;
  let termines = 0;
  async function travail() {
    while (suivant < ordre.length) {
      const i = ordre[suivant++];
      etats[i] = await avecFilet(verifier(adresses[i], delaiMs), delaiMs);
      termines += 1;
      if (termines % 250 === 0 || termines === ordre.length) {
        console.log(`${etiquette} ${termines} / ${ordre.length}`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(PARALLELES, indices.length) }, travail));
}

function hotesParEtat(urls, etats) {
  const parHote = new Map();
  urls.forEach((web, i) => {
    const hote = hoteNormalise(adresseComplete(web));
    if (!hote) return;
    if (!parHote.has(hote)) parHote.set(hote, []);
    parHote.get(hote).push(etats[i]);
  });
  return parHote;
}

function hotesCandidats(parHote) {
  return [...parHote]
    .filter(([, liste]) => liste.length > 0 && liste.every((etat) => etat === 'mort'))
    .map(([hote]) => hote);
}

async function controler() {
  const existant = JSON.parse(await readFile(FICHIER_SORTIE, 'utf8'));
  let liste = existant.hotesMorts;
  console.log(`Contrôle de la liste : ${liste.length} hôtes (vérifiée le ${existant.verifieLe}).`);
  const urls = await chargerLycees();
  const adresses = urls.map(adresseComplete);
  for (let tour = 1; tour <= TOURS_CONTROLE_MAX; tour++) {
    const candidats = new Set(liste);
    const indices = [];
    adresses.forEach((adresse, i) => {
      if (candidats.has(hoteNormalise(adresse))) indices.push(i);
    });
    console.log(`Tour ${tour} : ${indices.length} adresses à contrôler (délai ${DELAI_REPRISE_MS / 1000} s)…`);
    const deja = new Map();
    if (existsSync(FICHIER_CONTROLE)) {
      for (const ligne of (await readFile(FICHIER_CONTROLE, 'utf8')).split('\n')) {
        if (!ligne.trim()) continue;
        try {
          const e = JSON.parse(ligne);
          deja.set(e.url, e.etat);
        } catch {
          /* ligne coupée par une interruption */
        }
      }
    }
    const etatsTour = new Array(adresses.length);
    const aFaire = [];
    for (const i of indices) {
      if (deja.has(adresses[i])) etatsTour[i] = deja.get(adresses[i]);
      else aFaire.push(i);
    }
    if (aFaire.length > 0) {
      const resultats = new Array(adresses.length);
      await verifierLot(adresses, aFaire, resultats, {
        delaiMs: DELAI_REPRISE_MS,
        etiquette: `contrôle ${tour}`,
      });
      for (const i of aFaire) {
        etatsTour[i] = resultats[i];
        await appendFile(FICHIER_CONTROLE, JSON.stringify({ url: adresses[i], etat: resultats[i] }) + '\n');
      }
    }
    const vivants = new Set();
    for (const i of indices) {
      const etat = etatsTour[i];
      if (etat === 'ok' || etat === 'bloque' || etat === 'incertain') {
        vivants.add(hoteNormalise(adresses[i]));
      }
    }
    console.log(`Tour ${tour} : ${vivants.size} hôte(s) retiré(s) (une adresse répond).`);
    try {
      const { unlink } = await import('node:fs/promises');
      await unlink(FICHIER_CONTROLE);
    } catch {
      /* rien à supprimer */
    }
    if (vivants.size === 0) break;
    liste = liste.filter((hote) => !vivants.has(hote));
    const donnees = { verifieLe: new Date().toISOString().slice(0, 10), hotesMorts: [...liste].sort() };
    await writeFile(FICHIER_SORTIE, `${JSON.stringify(donnees, null, 2)}\n`);
  }
  console.log(`Liste finale : ${liste.length} hôtes injoignables. Écrit : ${FICHIER_SORTIE.pathname}`);
}

async function principal() {
  const urls = await chargerLycees();
  console.log(`${urls.length} adresses de sites à vérifier…`);
  const debut = Date.now();
  const adresses = urls.map(adresseComplete);
const etats = new Array(adresses.length).fill(null);
await verifierLot(adresses, adresses.map((_, i) => i), etats, { etiquette: 'progression' });

// 1) Second essai des adresses en délai dépassé ou en erreur réseau.
const aReprendre = [];
etats.forEach((etat, i) => {
  if (etat === 'delai' || etat === 'reseau') aReprendre.push(i);
});
if (aReprendre.length > 0) {
  console.log(
    `${aReprendre.length} adresses en délai dépassé ou en erreur réseau : 2e essai dans ${PAUSE_REPRISE_MS / 1000} s (délai ${DELAI_REPRISE_MS / 1000} s)…`
  );
  await new Promise((resolve) => setTimeout(resolve, PAUSE_REPRISE_MS));
  await verifierLot(adresses, aReprendre, etats, {
    delaiMs: DELAI_REPRISE_MS,
    etiquette: 'reprise',
  });
  let recuperees = 0;
  for (const i of aReprendre) {
    if (etats[i] === 'delai' || etats[i] === 'reseau') {
      etats[i] = 'mort';
    } else {
      recuperees += 1;
    }
  }
  console.log(
    `2e essai : ${recuperees} adresses récupérées, ${aReprendre.length - recuperees} toujours injoignables.`
  );
}

// 2) Contre-vérification des hôtes candidats : un hôte qui répond encore
//    (même lentement) n'est pas retenu comme mort.
const candidats = new Set(hotesCandidats(hotesParEtat(urls, etats)));
const aControler = [];
etats.forEach((etat, i) => {
  if (candidats.has(hoteNormalise(adresses[i]))) aControler.push(i);
});
if (aControler.length > 0) {
  console.log(
    `${candidats.size} hôtes candidats (${aControler.length} adresses) : contre-vérification dans ${PAUSE_REPRISE_MS / 1000} s (délai ${DELAI_REPRISE_MS / 1000} s)…`
  );
  await new Promise((resolve) => setTimeout(resolve, PAUSE_REPRISE_MS));
  const controle = new Array(adresses.length);
  await verifierLot(adresses, aControler, controle, {
    delaiMs: DELAI_REPRISE_MS,
    etiquette: 'contre-vérification',
  });
  let hotesSauves = 0;
  const hotesSauvesNoms = new Set();
  for (const i of aControler) {
    const etat = controle[i];
    if (etat === 'ok' || etat === 'bloque' || etat === 'incertain') {
      etats[i] = etat;
      hotesSauvesNoms.add(hoteNormalise(adresses[i]));
    }
  }
  hotesSauves = hotesSauvesNoms.size;
  console.log(
    `Contre-vérification : ${hotesSauves} hôtes retirés de la liste (une adresse répond).`
  );
}

const parHote = hotesParEtat(urls, etats);
const hotesMorts = hotesCandidats(parHote).sort();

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
}

if (process.argv.includes('--controler')) {
  await controler();
} else {
  await principal();
}
