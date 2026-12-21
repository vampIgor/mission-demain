import { QUESTIONS } from '../data/quiz.js';
import {
  DIM_META,
  DIM_ORDER,
  METIERS,
  metierDomaine,
  PACKS_GENERAL,
  PACKS_TECHNO,
  PACKS_PRO,
} from '../data/metiers.js';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function weightedScore(userDims, weights) {
  let sum = 0;
  let total = 0;
  for (const [key, weight] of Object.entries(weights)) {
    sum += (userDims[key] || 0) * weight;
    total += weight * 100;
  }
  return total === 0 ? 0 : (sum / total) * 100;
}

export function emptyAnswers() {
  return { q: {}, subjects: [], voiePref: null };
}

export function isQuizComplete(answers) {
  if (!answers || !answers.q) return false;
  const allQuestions = QUESTIONS.every((question) => typeof answers.q[question.id] === 'number');
  // L’étape des matières peut être passée : `subjects` vaut alors `null`.
  // Un tableau vide veut dire que l’étape n’est pas encore répondue.
  const subjectsDone =
    answers.subjects === null || (Array.isArray(answers.subjects) && answers.subjects.length > 0);
  return allQuestions && subjectsDone;
}

export function computeProfile(answers) {
  // 1. Score brut par dimension : 2 questions × 0 à 4 => 0 à 8
  const raw = Object.fromEntries(DIM_ORDER.map((key) => [key, 0]));
  const maxByDim = Object.fromEntries(DIM_ORDER.map((key) => [key, 0]));

  for (const question of QUESTIONS) {
    const value = answers.q?.[question.id];
    if (typeof value !== 'number') continue;
    raw[question.dim] += value;
    maxByDim[question.dim] += 4;
  }

  const dims = {};
  for (const key of DIM_ORDER) {
    dims[key] = Math.round((raw[key] / (maxByDim[key] || 1)) * 100);
  }

  const ranked = [...DIM_ORDER].sort((a, b) => dims[b] - dims[a]);
  const top = ranked[0];
  const second = ranked[1];
  const meta = DIM_META[top];

  // 2. Métiers : compatibilité pondérée avec le profil
  const classement = METIERS.map((job) => ({
    ...job,
    match: Math.round(clamp(weightedScore(dims, job.riasec), 0, 99)),
  })).sort((a, b) => b.match - a.match);

  const metiers = classement.slice(0, 6);
  // Si « Fabriquer & manipuler » est dans les 3 premiers élans, on réserve une
  // place à un métier concret (R en 1er : menuisier, mécanicien, électricien,
  // technicien de maintenance). Sans cela, un profil très « Aidant·e » n'aurait
  // que des métiers du soin ou du social.
  const estMetierConcret = (job) => metierDomaine(job) === 'R' && (job.riasec.R || 0) >= 3;
  if (ranked.slice(0, 3).includes('R') && !metiers.some(estMetierConcret)) {
    const meilleurConcret = classement.find(estMetierConcret);
    if (meilleurConcret) {
      metiers[metiers.length - 1] = meilleurConcret;
      metiers.sort((a, b) => b.match - a.match);
    }
  }

  // 3. Filières : score + petits bonus selon les matières aimées
  const liked = new Set(answers.subjects || []);
  const scorePack = (pack) => {
    const base = weightedScore(dims, pack.dims);
    const likedCount = (pack.subjects || []).filter((id) => liked.has(id)).length;
    const bonus = Math.min(likedCount * 4, 12);
    return Math.round(clamp(base + bonus, 0, 99));
  };

  const sortPacks = (packs) =>
    packs
      .map((pack) => ({ ...pack, match: scorePack(pack) }))
      .sort((a, b) => b.match - a.match);

  const general = sortPacks(PACKS_GENERAL);
  const techno = sortPacks(PACKS_TECHNO);
  const pro = sortPacks(PACKS_PRO);

  // 4. Voies : moyenne des 2 meilleures pistes pour le général, meilleure piste sinon
  const voieScores = {
    general: Math.round((general[0].match + general[1].match) / 2),
    techno: techno[0].match,
    pro: pro[0].match,
  };
  if (answers.voiePref && answers.voiePref !== 'unsure' && voieScores[answers.voiePref] != null) {
    voieScores[answers.voiePref] = clamp(voieScores[answers.voiePref] + 6, 0, 99);
  }
  const voies = [
    { id: 'general', label: 'Lycée général', match: voieScores.general },
    { id: 'techno', label: 'Lycée technologique', match: voieScores.techno },
    { id: 'pro', label: 'Lycée professionnel / CAP', match: voieScores.pro },
  ].sort((a, b) => b.match - a.match);

  return {
    dims,
    ranked,
    top,
    second,
    archetype: meta.archetype,
    summary: meta.summary,
    dimDetails: DIM_ORDER.map((key) => ({ ...DIM_META[key], score: dims[key] })),
    metiers,
    general: general.slice(0, 3),
    techno: techno.slice(0, 3),
    pro: pro.slice(0, 3),
    voies,
    recommendedVoie: voies[0].id,
    recommendedPack: {
      general: general[0],
      techno: techno[0],
      pro: pro[0],
    },
  };
}

export function voiePrefLabel(value) {
  return (
    {
      general: 'Lycée général',
      techno: 'Lycée technologique',
      pro: 'Lycée professionnel / CAP',
      unsure: 'Je ne sais pas encore',
    }[value] || ''
  );
}
