import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  BookOpen,
  Heart,
  Search,
  Sparkles,
  BriefcaseBusiness,
} from 'lucide-react';
import { DIM_META, DIM_ORDER, METIERS, metierDomaine, metierSearchName } from '../data/metiers.js';
import { chercherMetiers, preparerRecherche } from '../lib/rechercheMetiers.js';
import { XP } from '../lib/game.js';
import JeuxMetiers from './JeuxMetiers.jsx';
import FicheMetier from './FicheMetier.jsx';

export default function Metiers({ game, profile, onToggleMetier, onPlayed, onGoQuiz }) {
  const [query, setQuery] = useState('');
  const [domaine, setDomaine] = useState('all');
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [openJob, setOpenJob] = useState(null);

  const favorites = game.metiers || [];

  const matchById = useMemo(() => {
    const map = {};
    (profile?.metiers || []).forEach((job) => {
      map[job.id] = job.match;
    });
    return map;
  }, [profile]);

  const indexRecherche = useMemo(() => preparerRecherche(METIERS), []);
  const recherche = useMemo(() => chercherMetiers(indexRecherche, query), [indexRecherche, query]);
  const suggestions = recherche.suggestions;

  const jobs = useMemo(() => {
    return METIERS.map((job) => ({
      ...job,
      domaine: metierDomaine(job),
      match: matchById[job.id] ?? null,
    }))
      .filter((job) => domaine === 'all' || job.domaine === domaine)
      .filter((job) => !onlyFavs || favorites.includes(job.id))
      .filter((job) => !recherche.ids || recherche.ids.has(job.id))
      .sort((a, b) => {
        const diff = (b.match ?? -1) - (a.match ?? -1);
        return diff !== 0 ? diff : a.nom.localeCompare(b.nom, 'fr');
      });
  }, [domaine, onlyFavs, favorites, matchById, recherche]);

  return (
    <>
      <section className="section lycees-top metiers-top">
        <div className="container">
          <div className="section-head left lycees-head">
            <span className="eyebrow">
              <BriefcaseBusiness size={14} /> Métiers
            </span>
            <h1>Explore les métiers, à ta façon.</h1>
            <p>
              Jeux, fiches et favoris : découvre des métiers qui ne te ressemblent pas forcément,
              puis garde ceux qui t’intéressent. Tu peux tout faire dans l’ordre que tu veux.
            </p>
          </div>

          {!profile && (
            <div className="inline-invite">
              <span className="inline-invite-icon">
                <Sparkles size={18} />
              </span>
              <p>
                <strong>Astuce :</strong> fais le test de 3 minutes pour voir quels métiers
                correspondent le mieux à ton profil.
              </p>
              <button className="btn btn-small btn-primary" onClick={onGoQuiz}>
                Faire le test
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <JeuxMetiers game={game} onPlayed={onPlayed} onToggleMetier={onToggleMetier} />
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <Search size={14} /> Tous les métiers
            </span>
            <h2>{METIERS.length} métiers à explorer</h2>
            <p>
              Cherche un métier ou choisis un domaine. Ouvre une fiche pour voir le quotidien, les
              études, le salaire indicatif et les liens utiles.
            </p>
          </div>

          <div className="jobs-toolbar">
            <label className="field jobs-search">
              <span className="field-label">Rechercher un métier</span>
              <div className="input-wrap">
                <Search size={18} />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Ex : cuisine, santé, numérique…"
                />
              </div>
            </label>

            <div className="filter-group jobs-domains">
              <span className="filter-label">Domaine</span>
              <div className="filter-chips">
                <button
                  type="button"
                  className={`filter-chip ${domaine === 'all' ? 'active' : ''}`}
                  onClick={() => setDomaine('all')}
                >
                  Tous
                </button>
                {DIM_ORDER.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`filter-chip ${domaine === key ? 'active' : ''}`}
                    onClick={() => setDomaine(key)}
                  >
                    {DIM_META[key].short}
                  </button>
                ))}
                <button
                  type="button"
                  className={`filter-chip ${onlyFavs ? 'active' : ''}`}
                  onClick={() => setOnlyFavs((value) => !value)}
                  aria-pressed={onlyFavs}
                >
                  <Heart size={13} fill={onlyFavs ? 'currentColor' : 'none'} />
                  Mes favoris ({favorites.length})
                </button>
              </div>
            </div>
          </div>

          <p className="jobs-count" role="status">
            {jobs.length} métier{jobs.length > 1 ? 's' : ''} affiché{jobs.length > 1 ? 's' : ''}
            {favorites.length > 0 && ` · ${favorites.length} dans tes favoris`}
          </p>

          {jobs.length === 0 ? (
            <div className="empty-state small">
              <div className="empty-icon">
                {onlyFavs && favorites.length === 0 ? <Heart size={26} /> : <Search size={26} />}
              </div>
              <h2>
                {onlyFavs && favorites.length === 0
                  ? 'Aucun métier favori pour l’instant.'
                  : suggestions.length > 0
                    ? 'Vouliez-vous dire :'
                    : 'Aucun métier pour cette recherche.'}
              </h2>
              {suggestions.length > 0 && !(onlyFavs && favorites.length === 0) && (
                <div className="jobs-suggestions">
                  {suggestions.map((job) => (
                    <button
                      key={job.id}
                      type="button"
                      className="suggest-btn"
                      onClick={() => setQuery(metierSearchName(job))}
                    >
                      <span aria-hidden="true">{job.emoji}</span>
                      {job.nom}
                    </button>
                  ))}
                </div>
              )}
              <p>
                {onlyFavs && favorites.length === 0
                  ? 'Touche le cœur sur un métier pour le retrouver ici, puis reviens avec le filtre « Mes favoris ».'
                  : suggestions.length > 0
                    ? 'Touche un métier pour l’afficher, ou essaie un autre mot.'
                    : onlyFavs
                      ? 'Aucun de tes favoris ne correspond à cette recherche. Efface la recherche ou change de domaine.'
                      : 'Essaie un autre mot ou choisis « Tous » pour revoir la liste complète.'}
              </p>
            </div>
          ) : (
            <div className="jobs-grid">
              {jobs.map((job) => {
                const liked = favorites.includes(job.id);
                const salaire =
                  typeof job.salaireMin === 'number' ? `${job.salaire} brut / mois` : 'Salaire variable';
                return (
                  <article className={`job-card ${liked ? 'seen' : ''}`} key={job.id}>
                    <div className="job-top">
                      <span className="job-emoji" aria-hidden="true">
                        {job.emoji}
                      </span>
                      {job.match != null && <span className="match-badge soft">{job.match}%</span>}
                    </div>
                    <h3>{job.nom}</h3>
                    <p>{job.pitch}</p>
                    <div className="job-salaire">
                      <Banknote size={14} />
                      {salaire}
                    </div>
                    <div className="job-card-actions">
                      <button
                        type="button"
                        className="explore-btn"
                        onClick={() => setOpenJob(job)}
                        aria-label={`Voir la fiche de ${job.nom}`}
                      >
                        <BookOpen size={15} /> Voir la fiche
                      </button>
                      <button
                        type="button"
                        className={`explore-btn fav ${liked ? 'done' : ''}`}
                        onClick={() => onToggleMetier(job.id)}
                        aria-pressed={liked}
                      >
                        <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
                        {liked ? 'Dans mes favoris' : `Favori +${XP.metier} XP`}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="results-note">
            <p>
              <strong>Bon à savoir :</strong> les salaires sont des ordres de grandeur (brut par mois
              en début de carrière). Ils changent selon la région, l’entreprise et l’expérience. Pour
              chaque métier, la fiche Onisep donne plus de détails.
            </p>
          </div>
        </div>
      </section>

      {openJob && (
        <FicheMetier
          job={openJob}
          match={matchById[openJob.id]}
          liked={favorites.includes(openJob.id)}
          onToggle={onToggleMetier}
          onClose={() => setOpenJob(null)}
        />
      )}
    </>
  );
}
