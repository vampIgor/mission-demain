const GEO_APIS = [
  'https://data.geopf.fr/geocodage/search/',
  'https://api-adresse.data.gouv.fr/search/',
];
const ECOLE_API =
  'https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-annuaire-education/records';

const FIELDS = [
  'identifiant_de_l_etablissement',
  'nom_etablissement',
  'adresse_1',
  'code_postal',
  'nom_commune',
  'telephone',
  'mail',
  'web',
  'fiche_onisep',
  'position',
  'statut_public_prive',
  'libelle_nature',
  'voie_generale',
  'voie_technologique',
  'voie_professionnelle',
  'hebergement',
  'restauration',
  'apprentissage',
  'libelle_departement',
].join(',');

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

export function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function geoSearch(base, params) {
  let response;
  try {
    response = await fetch(`${base}?${new URLSearchParams(params).toString()}`, {
      signal: AbortSignal.timeout(12000),
    });
  } catch {
    throw new Error('RESEAU');
  }
  if (!response.ok) throw new Error('GEO_INDISPO');
  return response.json();
}

function toPlace(feature) {
  const [lon, lat] = feature.geometry.coordinates;
  const props = feature.properties;
  return {
    label: props.label,
    city: props.city || props.municipality || props.name,
    postcode: props.postcode,
    lat,
    lon,
  };
}

// Le géocodeur renvoie parfois une rue ou un lieu-dit qui porte le nom de la ville
// (par exemple « Rochefort » → une rue de Tinchebray) : on préfère la commune
// quand elle est aussi pertinente que le premier résultat.
function pickBestFeature(general, cities) {
  const top = general[0] || null;
  const city = cities[0] || null;
  if (!top) return city;
  if (top.properties?.type === 'municipality' || !city) return top;
  const topScore = top.properties?.score ?? 0;
  const cityScore = city.properties?.score ?? 0;
  return cityScore >= topScore - 0.03 ? city : top;
}

export async function geocodeAddress(query) {
  const text = query.trim().replace(/\s+/g, ' ');
  if (text.length < 2) {
    throw new Error('ADRESSE_COURTE');
  }
  let lastError = null;
  for (const base of GEO_APIS) {
    try {
      const [general, cities] = await Promise.all([
        geoSearch(base, { q: text, limit: '5' }),
        geoSearch(base, { q: text, limit: '3', type: 'municipality' }),
      ]);
      const feature = pickBestFeature(general.features || [], cities.features || []);
      if (!feature) throw new Error('ADRESSE_INTROUVABLE');
      return toPlace(feature);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('RESEAU');
}

export async function fetchLyceesNear(lat, lon, radiusKm) {
  const where = `type_etablissement="Lycée" AND within_distance(position, geom'POINT(${lon} ${lat})', ${radiusKm}km)`;
  const pageSize = 100;
  const maxResults = 400;
  let offset = 0;
  let total = Infinity;
  const all = [];

  while (offset < total && all.length < maxResults) {
    const params = new URLSearchParams({
      where,
      select: FIELDS,
      limit: String(pageSize),
      offset: String(offset),
    });
    let response;
    try {
      response = await fetch(`${ECOLE_API}?${params.toString()}`);
    } catch {
      throw new Error('RESEAU');
    }
    if (!response.ok) throw new Error('LYCEES_INDISPO');
    const data = await response.json();
    total = typeof data.total_count === 'number' ? data.total_count : 0;
    const results = data.results || [];
    all.push(...results);
    if (results.length < pageSize) break;
    offset += pageSize;
  }

  // L'Annuaire de l'éducation peut renvoyer deux fois le même établissement
  // (même identifiant) : on ne garde que la première occurrence pour que la
  // liste et le compteur restent justes et que les clés React soient uniques.
  const seen = new Set();
  return all
    .filter((item) => item.position?.lat != null && item.position?.lon != null)
    .filter((item) => {
      const id = item.identifiant_de_l_etablissement;
      if (!id) return true;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    })
    .map((item) => ({
      ...item,
      distance: distanceKm(lat, lon, item.position.lat, item.position.lon),
    }))
    .sort((a, b) => a.distance - b.distance);
}

export function lyceeVoies(lycee) {
  const voies = [];
  if (lycee.voie_generale === '1') voies.push('general');
  if (lycee.voie_technologique === '1') voies.push('techno');
  if (lycee.voie_professionnelle === '1') voies.push('pro');
  return voies;
}

export function hasVoie(lycee, voie) {
  if (voie === 'general') return lycee.voie_generale === '1';
  if (voie === 'techno') return lycee.voie_technologique === '1';
  if (voie === 'pro') return lycee.voie_professionnelle === '1';
  return false;
}

// Oui (1) / Non (0) / inconnu (null) : l'Annuaire donne 1 ou 0, mais un lycée
// gardé avant la mise à jour n'a pas encore l'information.
function triState(value) {
  if (value === 1 || value === '1' || value === true) return 1;
  if (value === 0 || value === '0' || value === false) return 0;
  return null;
}

// Types d’établissement de l’Annuaire de l’éducation : ils arrivent en majuscules,
// sans accents ni apostrophes. On les associe à une clé de traduction.
const NATURES_LYCEES = {
  'LYCEE D ENSEIGNEMENT GENERAL': 'lyceeGeneral',
  'LYCEE D ENSEIGNEMENT TECHNOLOGIQUE': 'lyceeTechno',
  'LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE': 'lyceeGeneralTechno',
  'LYCEE POLYVALENT': 'lyceePolyvalent',
  'LYCEE PROFESSIONNEL': 'lyceePro',
  'LYCEE ENS GENERAL TECHNO PROF AGRICOLE': 'lyceeAgricole',
  'LYCEE CLIMATIQUE': 'lyceeClimatique',
  'LYCEE EXPERIMENTAL': 'lyceeExperimental',
  'SECTION D ENSEIGNEMENT PROFESSIONNEL': 'sectionPro',
  'SECTION ENSEIGT GENERAL ET TECHNOLOGIQUE': 'sectionGeneralTechno',
  'ECOLES COMPOSEES UNIQT DE STS ET OU CPGE': 'ecoleStsCpge',
  'COLLEGE': 'college',
  'ECOLE PROFESSIONNELLE SPECIALISEE': 'ecoleProSpecialisee',
  'ECOLE SECONDAIRE SPECIALISEE (2 D CYCLE)': 'ecoleSecondaireSpecialisee',
  'CETAD (TOM)': 'cetad',
};

// Traduit le type d’établissement ; un libellé inconnu reste tel quel.
export function localiserNatureLycee(libelle, t) {
  const raw = String(libelle || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
  const key = NATURES_LYCEES[raw];
  return key ? t(`lycees.natures.${key}`) : libelle || '';
}

// Version allégée d'un lycée, gardée sur l'appareil pour la page « Mes résultats ».
export function compactLycee(lycee) {
  return {
    id: lycee.identifiant_de_l_etablissement,
    nom: lycee.nom_etablissement,
    nature: lycee.libelle_nature || '',
    adresse: lycee.adresse_1 || '',
    cp: lycee.code_postal || '',
    commune: lycee.nom_commune || '',
    statut: lycee.statut_public_prive || '',
    voie_generale: lycee.voie_generale,
    voie_technologique: lycee.voie_technologique,
    voie_professionnelle: lycee.voie_professionnelle,
    lat: lycee.position?.lat,
    lon: lycee.position?.lon,
    distance: typeof lycee.distance === 'number' ? lycee.distance : null,
    ficheOnisep: lycee.fiche_onisep || '',
    web: lycee.web || '',
    // Contact et options : déjà fournis par la recherche, utiles pour comparer.
    telephone: lycee.telephone || '',
    mail: lycee.mail || '',
    hebergement: triState(lycee.hebergement),
    restauration: triState(lycee.restauration),
    apprentissage: triState(lycee.apprentissage),
  };
}

export function normalizeSavedLycee(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.id !== 'string' || !raw.id) return null;
  const text = (value) => (typeof value === 'string' ? value : '');
  return {
    id: raw.id,
    nom: text(raw.nom) || 'Lycée',
    nature: text(raw.nature),
    adresse: text(raw.adresse),
    cp: text(raw.cp),
    commune: text(raw.commune),
    statut: text(raw.statut),
    voie_generale: raw.voie_generale,
    voie_technologique: raw.voie_technologique,
    voie_professionnelle: raw.voie_professionnelle,
    lat: typeof raw.lat === 'number' ? raw.lat : null,
    lon: typeof raw.lon === 'number' ? raw.lon : null,
    distance: typeof raw.distance === 'number' ? raw.distance : null,
    ficheOnisep: text(raw.ficheOnisep),
    web: text(raw.web),
    telephone: text(raw.telephone),
    mail: text(raw.mail),
    hebergement: triState(raw.hebergement),
    restauration: triState(raw.restauration),
    apprentissage: triState(raw.apprentissage),
  };
}
