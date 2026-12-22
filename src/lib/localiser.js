// Traduit à l’affichage les textes des données métiers, filières et photos.
// Les fichiers de src/data restent en français : ici, on remplace seulement
// les textes visibles par leur traduction (namespace « donnees »).

export function localiserMetier(job, t) {
  if (!job) return job;
  const base = `donnees.metiers.${job.id}`;
  return {
    ...job,
    nom: t(`${base}.nom`),
    pitch: t(`${base}.pitch`),
    apres: t(`${base}.apres`),
    quotidien: t(`${base}.quotidien`),
    salaire: t(`${base}.salaire`),
  };
}

export function localiserMetiers(jobs, t) {
  return (jobs || []).map((job) => localiserMetier(job, t));
}

export function localiserPack(pack, t) {
  if (!pack) return pack;
  const base = `donnees.packs.${pack.id}`;
  if (pack.specs) {
    // Filières du lycée général : 3 enseignements de spécialité.
    return {
      ...pack,
      nom: t(`${base}.nom`),
      tagline: t(`${base}.tagline`),
      specs: pack.specs.map((_, index) => t(`${base}.specs.s${index + 1}`)),
      examples: t(`${base}.examples`),
    };
  }
  if (pack.full) {
    // Filières technologiques : le nom est un sigle (STMG, STI2D…), inchangé.
    return {
      ...pack,
      full: t(`${base}.full`),
      desc: t(`${base}.desc`),
      examples: t(`${base}.examples`),
    };
  }
  // Familles de métiers du lycée professionnel / CAP.
  return {
    ...pack,
    nom: t(`${base}.nom`),
    desc: t(`${base}.desc`),
    examples: t(`${base}.examples`),
  };
}
