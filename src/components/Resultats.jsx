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
import FicheMetier from './FicheMetier.jsx';
import ComparateurLycees from './ComparateurLycees.jsx';
import CarnetQuestions from './CarnetQuestions.jsx';

const VOIE_LABELS = {
  general: 'Lycée général',
  techno: 'Lycée technologique',
  pro: 'Lycée professionnel / CAP',
};

const VOIE_SHORT = {
  general: 'Général',
  techno: 'Techno',
  pro: 'Pro',
};

function safeUrl(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}

function formatDistance(km) {
  if (typeof km !== 'number') return null;
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace('.', ',')} km`;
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
  const [openJob, setOpenJob] = useState(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const printDate = new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const favoriteIds = game.metiers || [];
  const favorites = favoriteIds.map(metierById).filter(Boolean);
  const likedPacks = (game.packs || []).map(findPack).filter(Boolean);
  const savedDetails = savedLycees || [];
  const savedIds = game.lycees || [];
  const detailed = savedDetails.filter((item) => savedIds.includes(item.id));
  const missingCount = savedIds.filter((id) => !detailed.some((item) => item.id === id)).length;

  return (
    <>
      <section className="section lycees-top results-top">
        <div className="container">
          {profile && (
            <div className="print-only print-head">
              <div>
                <strong>Mission Demain</strong>
                <span>Mes résultats après la 3e</span>
              </div>
              <div>
                <strong>{profileName || 'Mon profil'}</strong>
                <span>Imprimé le {printDate}</span>
              </div>
            </div>
          )}

          <div className="section-head left lycees-head">
            <span className="eyebrow">
              <Sparkles size={14} /> Mes résultats
            </span>
            <h1>Retrouve tout ce que tu as trouvé.</h1>
            <p>
              Tes voies, tes métiers favoris et tes lycées gardés sont réunis ici. Ils restent
              enregistrés sur cet appareil, dans ton profil.
            </p>
          </div>

          <div className="results-summary">
            <div className="results-stat">
              <strong>{profile ? profile.voies.length : 0}</strong>
              <span>voie{profile ? 's' : ''} comparée{profile && profile.voies.length > 1 ? 's' : ''}</span>
            </div>
            <div className="results-stat">
              <strong>{likedPacks.length}</strong>
              <span>filière{likedPacks.length > 1 ? 's' : ''} aimée{likedPacks.length > 1 ? 's' : ''}</span>
            </div>
            <div className="results-stat">
              <strong>{favorites.length}</strong>
              <span>métier{favorites.length > 1 ? 's' : ''} favori{favorites.length > 1 ? 's' : ''}</span>
            </div>
            <div className="results-stat">
              <strong>{savedIds.length}</strong>
              <span>lycée{savedIds.length > 1 ? 's' : ''} gardé{savedIds.length > 1 ? 's' : ''}</span>
            </div>
          </div>

          {profile && (
            <div className="results-print-row no-print">
              <button type="button" className="btn btn-outline" onClick={() => window.print()}>
                <Printer size={16} /> Imprimer mes résultats
              </button>
              <span>
                Une page propre à montrer à tes parents ou à ton professeur principal. Ton prénom et
                la date du jour figureront en haut.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Mes voies */}
      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <Route size={14} /> Mes voies
            </span>
            <h2>La voie qui te correspond</h2>
          </div>

          {!profile ? (
            <div className="empty-state small">
              <div className="empty-icon">
                <Sparkles size={26} />
              </div>
              <h2>Pas encore de résultat.</h2>
              <p>Réponds à 12 questions + 2 étapes pour découvrir ton profil et les voies qui te correspondent.</p>
              <button className="btn btn-primary" onClick={onGoQuiz}>
                Faire le test
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="results-voies">
              <article className="results-card voie-main">
                <span className="pack-label">Ton profil dominant</span>
                <h3>{profile.archetype}</h3>
                <p>{profile.summary}</p>
                <div className="results-voie-top">
                  <GraduationCap size={18} />
                  <div>
                    <span className="pack-label">Voie conseillée</span>
                    <strong>
                      {VOIE_LABELS[profile.voies[0].id]} · {profile.voies[0].match}%
                    </strong>
                  </div>
                </div>
                <div className="results-voies-bars">
                  {profile.voies.map((voie) => (
                    <div className="results-voie-row" key={voie.id}>
                      <span>{VOIE_LABELS[voie.id]}</span>
                      <div className="bar-track">
                        <i style={{ width: `${Math.max(voie.match, 5)}%` }} />
                      </div>
                      <strong>{voie.match}%</strong>
                    </div>
                  ))}
                </div>
                <button className="btn btn-outline btn-small" onClick={onGoProfil}>
                  Voir mon profil complet
                  <ArrowRight size={15} />
                </button>
              </article>

              <article className="results-card">
                <span className="pack-label">Filières que tu as aimées</span>
                {likedPacks.length === 0 ? (
                  <div className="results-empty">
                    <p>
                      Tu n’as pas encore mis de cœur à une filière. Dans ton profil, choisis une voie
                      puis touche « J’aime cette piste ».
                    </p>
                    <button className="btn btn-small btn-outline" onClick={onGoProfil}>
                      Voir les filières
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  <>
                    <ul className="results-packs">
                      {likedPacks.map(({ pack, voieLabel }) => (
                        <li key={pack.id}>
                          <div>
                            <small>{voieLabel}</small>
                            <strong>{pack.nom}</strong>
                            {pack.examples && <span>{pack.examples}</span>}
                          </div>
                          <button
                            type="button"
                            className="fav-remove"
                            onClick={() => onTogglePack(pack.id)}
                            aria-label={`Retirer ${pack.nom} de mes filières aimées`}
                            title="Retirer"
                          >
                            <Heart size={15} fill="currentColor" />
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button className="btn btn-small btn-outline" onClick={onGoProfil}>
                      Voir toutes les filières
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
              <BriefcaseBusiness size={14} /> Mes métiers favoris
            </span>
            <h2>Les métiers qui te plaisent</h2>
            <p>Les fiches que tu as ajoutées avec le cœur, sur ton profil ou dans l’onglet Métiers.</p>
          </div>

          {favorites.length === 0 ? (
            <div className="empty-state small">
              <div className="empty-icon">
                <BriefcaseBusiness size={26} />
              </div>
              <h2>Aucun métier favori pour l’instant.</h2>
              <p>Parcours les fiches métiers, regarde le salaire et les études, puis touche le cœur.</p>
              <button className="btn btn-primary" onClick={onGoMetiers}>
                Découvrir les métiers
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
                      aria-label={`Retirer ${job.nom} de mes favoris`}
                      title="Retirer des favoris"
                    >
                      <Heart size={15} fill="currentColor" />
                    </button>
                  </div>
                  <h3>{job.nom}</h3>
                  <p>{job.pitch}</p>
                  <div className="job-salaire">
                    <span>
                      {typeof job.salaireMin === 'number'
                        ? `${job.salaire} brut / mois`
                        : 'Salaire variable'}
                    </span>
                  </div>
                  <div className="job-card-actions">
                    <button type="button" className="explore-btn" onClick={() => setOpenJob(job)}>
                      <BookOpen size={15} /> Voir la fiche
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {favorites.length > 0 && (
            <div className="jobs-more">
              <button className="btn btn-outline" onClick={onGoMetiers}>
                Explorer d’autres métiers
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
              <MapPin size={14} /> Mes lycées gardés
            </span>
            <h2>Les lycées de ta liste</h2>
            <p>Les lycées que tu as gardés pendant ta recherche. Tu peux en retirer ou en ajouter.</p>
          </div>

          {savedIds.length === 0 ? (
            <div className="empty-state small">
              <div className="empty-icon teal">
                <MapPin size={26} />
              </div>
              <h2>Ta liste de lycées est vide.</h2>
              <p>Cherche les lycées autour de chez toi, puis touche « Garder ce lycée ».</p>
              <button className="btn btn-primary" onClick={onGoLycees}>
                Chercher un lycée
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <>
              {detailed.length >= 2 && (
                <div className="compare-cta">
                  <div>
                    <strong>Compare tes lycées</strong>
                    <p>
                      Mets 2 ou 3 lycées côte à côte : distance, statut, voies, internat,
                      restauration et contact.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setCompareOpen(true)}
                  >
                    <GitCompare size={16} /> Comparer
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
                  const distance = formatDistance(lycee.distance);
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
                              {lycee.statut}
                            </span>
                          )}
                          {voies.map((voie) => (
                            <span className="tag tag-voie" key={voie}>
                              {VOIE_SHORT[voie]}
                            </span>
                          ))}
                          {distance && <span className="tag tag-saved">À {distance}</span>}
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
                              Fiche Onisep
                              <ExternalLink size={14} />
                            </a>
                          )}
                          {web && (
                            <a className="btn btn-small btn-outline" href={web} target="_blank" rel="noreferrer">
                              Site du lycée
                            </a>
                          )}
                          {maps && (
                            <a className="btn btn-small btn-outline" href={maps} target="_blank" rel="noreferrer">
                              <MapPin size={14} />
                              Itinéraire
                            </a>
                          )}
                          <button
                            type="button"
                            className="btn btn-small btn-ghost fav-remove-btn"
                            onClick={() => onRemoveLycee(lycee.id)}
                          >
                            <Heart size={14} /> Retirer de ma liste
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {missingCount > 0 && (
                <p className="saved-note">
                  <Check size={14} /> {missingCount} autre{missingCount > 1 ? 's' : ''} lycée
                  {missingCount > 1 ? 's' : ''} gardé{missingCount > 1 ? 's' : ''} avant la mise à
                  jour : retrouve-{missingCount > 1 ? 'les' : 'le'} dans l’onglet Lycées.
                </p>
              )}

              <div className="results-note">
                <p>
                  <strong>Liens officiels :</strong> le site du lycée et la fiche Onisep viennent de
                  l’annuaire de l’État. Certaines fiches ne sont pas à jour : si un lien ne s’ouvre
                  pas, cherche le lycée par son nom sur un moteur de recherche.
                </p>
              </div>

              <div className="results-actions">
                <button className="btn btn-outline" onClick={onGoLycees}>
                  <MapPin size={16} />
                  Chercher d’autres lycées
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
