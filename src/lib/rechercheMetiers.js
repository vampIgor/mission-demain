// Recherche dans les métiers : ignore les majuscules et les accents, accepte
// les débuts de mots (« boul » trouve « boulanger ») et propose des métiers
// proches quand la requête contient une petite faute de frappe.

export function normaliserTexte(texte) {
  return String(texte || '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function decouperMots(texte) {
  const normalise = normaliserTexte(texte);
  return normalise ? normalise.split(' ') : [];
}

// Distance d'édition (Damerau-Levenshtein) : une lettre changée, ajoutée,
// retirée ou deux lettres voisines inversées comptent pour 1.
// Renvoie max + 1 dès que la distance dépasse max.
function distance(a, b, max = Infinity) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let avant = null;
  let prec = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cour = [i];
    let minLigne = i;
    for (let j = 1; j <= b.length; j++) {
      const cout = a[i - 1] === b[j - 1] ? 0 : 1;
      let valeur = Math.min(prec[j] + 1, cour[j - 1] + 1, prec[j - 1] + cout);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        valeur = Math.min(valeur, avant[j - 2] + 1);
      }
      cour[j] = valeur;
      if (valeur < minLigne) minLigne = valeur;
    }
    if (minLigne > max) return max + 1;
    avant = prec;
    prec = cour;
  }
  return prec[b.length];
}

// Prépare les mots de chaque métier une seule fois (nom, pitch, quotidien, apres).
export function preparerRecherche(metiers) {
  return metiers.map((job) => {
    const motsNom = decouperMots(job.nom);
    const autres = [job.pitch, job.quotidien, job.apres].filter(Boolean).join(' ');
    return { job, motsNom, motsTous: [...motsNom, ...decouperMots(autres)] };
  });
}

// Nombre de fautes tolérées pour un mot : aucune sur les mots très courts,
// une sur 4-5 lettres, deux à partir de 6 lettres.
function fautesTolerees(mot) {
  if (mot.length >= 6) return 2;
  if (mot.length >= 4) return 1;
  return 0;
}

function scoreProche(entree, tokens) {
  let total = 0;
  let dansNom = 0;
  for (const token of tokens) {
    const max = fautesTolerees(token);
    if (max === 0) return null;
    let meilleure = max + 1;
    let viaNom = false;
    for (const mot of entree.motsNom) {
      const d = distance(token, mot, max);
      if (d < meilleure) {
        meilleure = d;
        viaNom = true;
      }
    }
    for (const mot of entree.motsTous) {
      const d = distance(token, mot, max);
      if (d < meilleure) {
        meilleure = d;
        viaNom = false;
      }
    }
    if (meilleure > max) return null;
    total += meilleure;
    if (viaNom) dansNom += 1;
  }
  return { total, dansNom };
}

// Renvoie les identifiants des métiers trouvés, ou des suggestions quand la
// recherche ne donne aucun résultat exact. « actif » vaut false si la requête
// est vide.
export function chercherMetiers(index, requete) {
  const tokens = decouperMots(requete);
  if (tokens.length === 0) return { actif: false, ids: null, suggestions: [] };

  const exacts = index.filter((entree) =>
    tokens.every((token) => entree.motsTous.some((mot) => mot.startsWith(token)))
  );
  if (exacts.length > 0) {
    return { actif: true, ids: new Set(exacts.map((entree) => entree.job.id)), suggestions: [] };
  }

  const suggestions = index
    .map((entree) => ({ entree, score: scoreProche(entree, tokens) }))
    .filter((item) => item.score)
    .sort((a, b) => {
      if (a.score.total !== b.score.total) return a.score.total - b.score.total;
      if (a.score.dansNom !== b.score.dansNom) return b.score.dansNom - a.score.dansNom;
      return a.entree.job.nom.localeCompare(b.entree.job.nom, 'fr');
    })
    .slice(0, 4)
    .map((item) => item.entree.job);

  return { actif: true, ids: new Set(), suggestions };
}
