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
import { DIM_ORDER, METIERS, metierDomaine, metierSearchName } from '../data/metiers.js';
import { chercherMetiers, preparerRecherche } from '../lib/rechercheMetiers.js';
import { XP } from '../lib/game.js';
import { useI18n } from '../lib/i18n.jsx';
import { localiserMetiers } from '../lib/localiser.js';
import JeuxMetiers from './JeuxMetiers.jsx';
import FicheMetier from './FicheMetier.jsx';

export default function Metiers({ game, profile, onToggleMetier, onPlayed, onGoQuiz }) {
  const { t, lang } = useI18n();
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

  const jobsLocalises = useMemo(() => localiserMetiers(METIERS, t), [t]);
  const indexRecherche = useMemo(() => preparerRecherche(jobsLocalises), [jobsLocalises]);
  const recherche = useMemo(() => chercherMetiers(indexRecherche, query), [indexRecherche, query]);
  const suggestions = recherche.suggestions;

  const jobs = useMemo(() => {
    return jobsLocalises.map((job) => ({
      ...job,
      domaine: metierDomaine(job),
      match: matchById[job.id] ?? null,
    }))
      .filter((job) => domaine === 'all' || job.domaine === domaine)
      .filter((job) => !onlyFavs || favorites.includes(job.id))
      .filter((job) => !recherche.ids || recherche.ids.has(job.id))
      .sort((a, b) => {
        const diff = (b.match ?? -1) - (a.match ?? -1);
        return diff !== 0 ? diff : a.nom.localeCompare(b.nom, lang);
      });
  }, [domaine, onlyFavs, favorites, matchById, recherche, jobsLocalises, lang]);

  return (
    <>
      <section className="section lycees-top metiers-top">
        <div className="container">
          <div className="section-head left lycees-head">
            <span className="eyebrow">
              <BriefcaseBusiness size={14} /> {t('metiers.head.eyebrow')}
            </span>
            <h1>{t('metiers.head.title')}</h1>
            <p>{t('metiers.head.text')}</p>
          </div>

          {!profile && (
            <div className="inline-invite">
              <span className="inline-invite-icon">
                <Sparkles size={18} />
              </span>
              <p>
                <strong>{t('metiers.invite.strong')}</strong> {t('metiers.invite.text')}
              </p>
              <button className="btn btn-small btn-primary" onClick={onGoQuiz}>
                {t('metiers.invite.cta')}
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
              <Search size={14} /> {t('metiers.list.eyebrow')}
            </span>
            <h2>{t('metiers.list.title', { count: METIERS.length })}</h2>
            <p>{t('metiers.list.text')}</p>
          </div>

          <div className="jobs-toolbar">
            <label className="field jobs-search">
              <span className="field-label">{t('metiers.list.searchLabel')}</span>
              <div className="input-wrap">
                <Search size={18} />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t('metiers.list.searchPlaceholder')}
                />
              </div>
            </label>

            <div className="filter-group jobs-domains">
              <span className="filter-label">{t('metiers.list.domain')}</span>
              <div className="filter-chips">
                <button
                  type="button"
                  className={`filter-chip ${domaine === 'all' ? 'active' : ''}`}
                  onClick={() => setDomaine('all')}
                >
                  {t('metiers.list.all')}
                </button>
                {DIM_ORDER.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`filter-chip ${domaine === key ? 'active' : ''}`}
                    onClick={() => setDomaine(key)}
                  >
                    {t(`donnees.dim.${key}.short`)}
                  </button>
                ))}
                <button
                  type="button"
                  className={`filter-chip ${onlyFavs ? 'active' : ''}`}
                  onClick={() => setOnlyFavs((value) => !value)}
                  aria-pressed={onlyFavs}
                >
                  <Heart size={13} fill={onlyFavs ? 'currentColor' : 'none'} />
                  {t('metiers.list.favs', { count: favorites.length })}
                </button>
              </div>
            </div>
          </div>

          <p className="jobs-count" role="status">
            {t('metiers.list.count', { count: jobs.length })}
            {favorites.length > 0 && ` · ${t('metiers.list.favCount', { count: favorites.length })}`}
          </p>

          {jobs.length === 0 ? (
            <div className="empty-state small">
              <div className="empty-icon">
                {onlyFavs && favorites.length === 0 ? <Heart size={26} /> : <Search size={26} />}
              </div>
              <h2>
                {onlyFavs && favorites.length === 0
                  ? t('metiers.list.empty.favTitle')
                  : suggestions.length > 0
                    ? t('metiers.list.empty.suggestTitle')
                    : t('metiers.list.empty.noneTitle')}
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
                  ? t('metiers.list.empty.favText')
                  : suggestions.length > 0
                    ? t('metiers.list.empty.suggestText')
                    : onlyFavs
                      ? t('metiers.list.empty.filteredText')
                      : t('metiers.list.empty.noneText')}
              </p>
            </div>
          ) : (
            <div className="jobs-grid">
              {jobs.map((job) => {
                const liked = favorites.includes(job.id);
                const salaire =
                  typeof job.salaireMin === 'number'
                    ? t('metiers.list.salary', { salaire: job.salaire })
                    : t('metiers.list.salaryVariable');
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
                        aria-label={t('metiers.list.seeSheetAria', { nom: job.nom })}
                      >
                        <BookOpen size={15} /> {t('metiers.list.seeSheet')}
                      </button>
                      <button
                        type="button"
                        className={`explore-btn fav ${liked ? 'done' : ''}`}
                        onClick={() => onToggleMetier(job.id)}
                        aria-pressed={liked}
                      >
                        <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
                        {liked
                          ? t('metiers.list.liked')
                          : t('metiers.list.like', { xp: XP.metier })}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="results-note">
            <p>
              <strong>{t('metiers.note.strong')}</strong> {t('metiers.note.before')}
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
