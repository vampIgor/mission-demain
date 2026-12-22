import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ExternalLink,
  GraduationCap,
  GitCompare,
  Heart,
  MapPin,
  Printer,
  Route,
  Sparkles,
} from 'lucide-react';
import { findPack, metierById } from '../data/metiers.js';
import { lyceeVoies } from '../lib/lycees.js';
import { useI18n } from '../lib/i18n.jsx';
import { localiserMetier, localiserPack } from '../lib/localiser.js';
import FicheMetier from './FicheMetier.jsx';
import ComparateurLycees from './ComparateurLycees.jsx';
import CarnetQuestions from './CarnetQuestions.jsx';

function safeUrl(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}

function formatDistance(km, t, formatNumber) {
  if (typeof km !== 'number') return null;
  if (km < 1) {
    return t('lycees.distance.meters', { value: formatNumber(Math.round(km * 1000)) });
  }
  return t('lycees.distance.km', {
    value: formatNumber(km, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  });
}

export default function Resultats({
  profile,
  profileName,
  game,
  savedLycees,
  questions,
  onAddQuestion,
  onRemoveQuestion,
  onGoQuiz,
  onGoProfil,
  onGoMetiers,
  onGoLycees,
  onToggleMetier,
  onTogglePack,
  onRemoveLycee,
}) {
  const { t, formatDate, formatNumber } = useI18n();
  const [openJob, setOpenJob] = useState(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const printDate = formatDate(new Date(), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const favoriteIds = game.metiers || [];
  const favorites = favoriteIds
    .map(metierById)
    .filter(Boolean)
    .map((job) => localiserMetier(job, t));
  const likedPacks = (game.packs || [])
    .map(findPack)
    .filter(Boolean)
    .map(({ pack, voie }) => ({ pack: localiserPack(pack, t), voie }));
  const savedDetails = savedLycees || [];
  const savedIds = game.lycees || [];
  const detailed = savedDetails.filter((item) => savedIds.includes(item.id));
  const missingCount = savedIds.filter((id) => !detailed.some((item) => item.id === id)).length;
  const voiesCount = profile ? profile.voies.length : 0;

  return (
    <>
      <section className="section lycees-top results-top">
        <div className="container">
          {profile && (
            <div className="print-only print-head">
              <div>
                <strong>Mission Demain</strong>
                <span>{t('resultats.print.title')}</span>
              </div>
              <div>
                <strong>{profileName || t('resultats.print.profileFallback')}</strong>
                <span>{t('resultats.print.printedOn', { date: printDate })}</span>
              </div>
            </div>
          )}

          <div className="section-head left lycees-head">
            <span className="eyebrow">
              <Sparkles size={14} /> {t('resultats.header.eyebrow')}
            </span>
            <h1>{t('resultats.header.title')}</h1>
            <p>{t('resultats.header.intro')}</p>
          </div>

          <div className="results-summary">
            <div className="results-stat">
              <strong>{voiesCount}</strong>
              <span>{t('resultats.stats.voies', { count: voiesCount })}</span>
            </div>
            <div className="results-stat">
              <strong>{likedPacks.length}</strong>
              <span>{t('resultats.stats.packs', { count: likedPacks.length })}</span>
            </div>
            <div className="results-stat">
              <strong>{favorites.length}</strong>
              <span>{t('resultats.stats.metiers', { count: favorites.length })}</span>
            </div>
            <div className="results-stat">
              <strong>{savedIds.length}</strong>
              <span>{t('resultats.stats.lycees', { count: savedIds.length })}</span>
            </div>
          </div>

          {profile && (
            <div className="results-print-row no-print">
              <button type="button" className="btn btn-outline" onClick={() => window.print()}>
                <Printer size={16} /> {t('resultats.printRow.button')}
              </button>
              <span>{t('resultats.printRow.note')}</span>
            </div>
          )}
        </div>
      </section>

      {/* Mes voies */}
      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <Route size={14} /> {t('resultats.voies.eyebrow')}
            </span>
            <h2>{t('resultats.voies.title')}</h2>
          </div>

          {!profile ? (
            <div className="empty-state small">
              <div className="empty-icon">
                <Sparkles size={26} />
              </div>
              <h2>{t('resultats.voies.emptyTitle')}</h2>
              <p>{t('resultats.voies.emptyBody')}</p>
              <button className="btn btn-primary" onClick={onGoQuiz}>
                {t('resultats.voies.ctaQuiz')}
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="results-voies">
              <article className="results-card voie-main">
                <span className="pack-label">{t('resultats.voies.dominant')}</span>
                <h3>{t(`donnees.dim.${profile.top}.archetype`)}</h3>
                <p>{t(`donnees.dim.${profile.top}.summary`)}</p>
                <div className="results-voie-top">
                  <GraduationCap size={18} />
                  <div>
                    <span className="pack-label">{t('resultats.voies.recommended')}</span>
                    <strong>
                      {t(`resultats.voieLabels.${profile.voies[0].id}`)} · {profile.voies[0].match}%
                    </strong>
                  </div>
                </div>
                <div className="results-voies-bars">
                  {profile.voies.map((voie) => (
                    <div className="results-voie-row" key={voie.id}>
                      <span>{t(`resultats.voieLabels.${voie.id}`)}</span>
                      <div className="bar-track">
                        <i style={{ width: `${Math.max(voie.match, 5)}%` }} />
                      </div>
                      <strong>{voie.match}%</strong>
                    </div>
                  ))}
                </div>
                <button className="btn btn-outline btn-small" onClick={onGoProfil}>
                  {t('resultats.voies.fullProfile')}
                  <ArrowRight size={15} />
                </button>
              </article>

              <article className="results-card">
                <span className="pack-label">{t('resultats.packs.label')}</span>
                {likedPacks.length === 0 ? (
                  <div className="results-empty">
                    <p>{t('resultats.packs.empty')}</p>
                    <button className="btn btn-small btn-outline" onClick={onGoProfil}>
                      {t('resultats.packs.see')}
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  <>
                    <ul className="results-packs">
                      {likedPacks.map(({ pack, voie }) => (
                        <li key={pack.id}>
                          <div>
                            <small>{t(`resultats.voieLabels.${voie}`)}</small>
                            <strong>{pack.nom}</strong>
                            {pack.examples && <span>{pack.examples}</span>}
                          </div>
                          <button
                            type="button"
                            className="fav-remove"
                            onClick={() => onTogglePack(pack.id)}
                            aria-label={t('resultats.packs.removeAria', { name: pack.nom })}
                            title={t('resultats.packs.removeTitle')}
                          >
                            <Heart size={15} fill="currentColor" />
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button className="btn btn-small btn-outline" onClick={onGoProfil}>
                      {t('resultats.packs.seeAll')}
                      <ArrowRight size={14} />
                    </button>
                  </>
                )}
              </article>
            </div>
          )}
        </div>
      </section>

      {/* Mes métiers favoris */}
      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <BriefcaseBusiness size={14} /> {t('resultats.metiers.eyebrow')}
            </span>
            <h2>{t('resultats.metiers.title')}</h2>
            <p>{t('resultats.metiers.intro')}</p>
          </div>

          {favorites.length === 0 ? (
            <div className="empty-state small">
              <div className="empty-icon">
                <BriefcaseBusiness size={26} />
              </div>
              <h2>{t('resultats.metiers.emptyTitle')}</h2>
              <p>{t('resultats.metiers.emptyBody')}</p>
              <button className="btn btn-primary" onClick={onGoMetiers}>
                {t('resultats.metiers.cta')}
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="jobs-grid">
              {favorites.map((job) => (
                <article className="job-card seen" key={job.id}>
                  <div className="job-top">
                    <span className="job-emoji" aria-hidden="true">
                      {job.emoji}
                    </span>
                    <button
                      type="button"
                      className="fav-remove"
                      onClick={() => onToggleMetier(job.id)}
                      aria-label={t('resultats.metiers.removeAria', { name: job.nom })}
                      title={t('resultats.metiers.removeTitle')}
                    >
                      <Heart size={15} fill="currentColor" />
                    </button>
                  </div>
                  <h3>{job.nom}</h3>
                  <p>{job.pitch}</p>
                  <div className="job-salaire">
                    <span>
                      {typeof job.salaireMin === 'number'
                        ? t('resultats.metiers.salary', { salary: job.salaire })
                        : t('resultats.metiers.salaryVariable')}
                    </span>
                  </div>
                  <div className="job-card-actions">
                    <button type="button" className="explore-btn" onClick={() => setOpenJob(job)}>
                      <BookOpen size={15} /> {t('resultats.metiers.seeCard')}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {favorites.length > 0 && (
            <div className="jobs-more">
              <button className="btn btn-outline" onClick={onGoMetiers}>
                {t('resultats.metiers.more')}
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Mes lycées gardés */}
      <section className="section section-tight results-lycees">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <MapPin size={14} /> {t('resultats.lycees.eyebrow')}
            </span>
            <h2>{t('resultats.lycees.title')}</h2>
            <p>{t('resultats.lycees.intro')}</p>
          </div>

          {savedIds.length === 0 ? (
            <div className="empty-state small">
              <div className="empty-icon teal">
                <MapPin size={26} />
              </div>
              <h2>{t('resultats.lycees.emptyTitle')}</h2>
              <p>{t('resultats.lycees.emptyBody')}</p>
              <button className="btn btn-primary" onClick={onGoLycees}>
                {t('resultats.lycees.cta')}
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <>
              {detailed.length >= 2 && (
                <div className="compare-cta">
                  <div>
                    <strong>{t('resultats.lycees.compareTitle')}</strong>
                    <p>{t('resultats.lycees.compareBody')}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setCompareOpen(true)}
                  >
                    <GitCompare size={16} /> {t('resultats.lycees.compareCta')}
                  </button>
                </div>
              )}

              <div className="saved-list">
                {detailed.map((lycee) => {
                  const voies = lyceeVoies(lycee);
                  const onisep = safeUrl(lycee.ficheOnisep);
                  const web = safeUrl(lycee.web);
                  const maps =
                    typeof lycee.lat === 'number' && typeof lycee.lon === 'number'
                      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                          `${lycee.lat},${lycee.lon}`
                        )}`
                      : null;
                  const distance = formatDistance(lycee.distance, t, formatNumber);
                  return (
                    <article className="saved-lycee" key={lycee.id}>
                      <div className="saved-lycee-main">
                        <div className="lycee-tags">
                          {lycee.statut && (
                            <span
                              className={`tag ${
                                lycee.statut === 'Public' ? 'tag-public' : 'tag-prive'
                              }`}
                            >
                              {lycee.statut === 'Public'
                                ? t('lycees.statutPublic')
                                : t('lycees.statutPrive')}
                            </span>
                          )}
                          {voies.map((voie) => (
                            <span className="tag tag-voie" key={voie}>
                              {t(`resultats.voieShort.${voie}`)}
                            </span>
                          ))}
                          {distance && (
                            <span className="tag tag-saved">
                              {t('resultats.lycees.atDistance', { distance })}
                            </span>
                          )}
                        </div>
                        <h3>{lycee.nom}</h3>
                        <p className="lycee-address">
                          <MapPin size={15} />
                          {[lycee.adresse, `${lycee.cp} ${lycee.commune}`.trim()]
                            .filter(Boolean)
                            .join(', ') || lycee.commune}
                        </p>
                        <div className="lycee-actions">
                          {onisep && (
                            <a className="btn btn-small btn-primary" href={onisep} target="_blank" rel="noreferrer">
                              {t('resultats.lycees.onisep')}
                              <ExternalLink size={14} />
                            </a>
                          )}
                          {web && (
                            <a className="btn btn-small btn-outline" href={web} target="_blank" rel="noreferrer">
                              {t('resultats.lycees.website')}
                            </a>
                          )}
                          {maps && (
                            <a className="btn btn-small btn-outline" href={maps} target="_blank" rel="noreferrer">
                              <MapPin size={14} />
                              {t('resultats.lycees.itinerary')}
                            </a>
                          )}
                          <button
                            type="button"
                            className="btn btn-small btn-ghost fav-remove-btn"
                            onClick={() => onRemoveLycee(lycee.id)}
                          >
                            <Heart size={14} /> {t('resultats.lycees.remove')}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {missingCount > 0 && (
                <p className="saved-note">
                  <Check size={14} /> {t('resultats.lycees.missing', { count: missingCount })}
                </p>
              )}

              <div className="results-note">
                <p>
                  <strong>{t('lycees.notes.officialStrong')}</strong>{' '}
                  {t('lycees.notes.official')}
                </p>
              </div>

              <div className="results-actions">
                <button className="btn btn-outline" onClick={onGoLycees}>
                  <MapPin size={16} />
                  {t('resultats.lycees.searchMore')}
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Mes questions */}
      <CarnetQuestions
        questions={questions || []}
        onAdd={onAddQuestion}
        onRemove={onRemoveQuestion}
      />

      {openJob && (
        <FicheMetier
          job={openJob}
          liked={favoriteIds.includes(openJob.id)}
          onToggle={onToggleMetier}
          onClose={() => setOpenJob(null)}
        />
      )}

      {compareOpen && detailed.length >= 2 && (
        <ComparateurLycees lycees={detailed} onClose={() => setCompareOpen(false)} />
      )}
    </>
  );
}
