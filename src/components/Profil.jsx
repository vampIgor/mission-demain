import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  BookOpen,
  BriefcaseBusiness,
  Compass,
  ExternalLink,
  Gamepad2,
  Heart,
  MapPin,
  RefreshCw,
  Route,
  Sparkles,
  School,
} from 'lucide-react';
import { DIM_META } from '../data/metiers.js';
import { voiePrefLabel } from '../lib/orientation.js';
import { XP } from '../lib/game.js';
import FicheMetier from './FicheMetier.jsx';

const VOIE_INFO = {
  general: {
    emoji: '📚',
    title: 'Lycée général',
    desc: 'Tu gardes des matières générales et tu choisis 3 enseignements de spécialité en 1ère.',
    note: 'Pour qui aime apprendre, réfléchir et se spécialiser progressivement. Ça mène à l’université, aux prépas, aux écoles ou à certains BTS.',
  },
  techno: {
    emoji: '🧪',
    title: 'Lycée technologique',
    desc: 'Tu apprends par la pratique, avec des enseignements appliqués à un domaine.',
    note: 'Pour qui aime le concret et les projets. Ça mène surtout à des BTS, BUT ou écoles spécialisées.',
  },
  pro: {
    emoji: '🔨',
    title: 'Lycée professionnel / CAP',
    desc: 'Tu te formes à un métier avec beaucoup de pratique et des stages en entreprise.',
    note: 'Pour qui veut entrer vite dans un métier ou continuer ensuite en BTS. Le CAP se fait en 2 ans, le bac pro en 3 ans.',
  },
};

function packSubtitle(pack) {
  return pack.full || pack.tagline || '';
}

function PackCard({ pack, featured, liked, onToggle }) {
  return (
    <article className={`pack-card ${featured ? 'featured' : ''} ${liked ? 'liked' : ''}`}>
      <div className="pack-head">
        <div>
          {featured && <span className="pack-star">Piste n°1 pour toi</span>}
          <h4>{pack.nom}</h4>
          <p className="pack-sub">{packSubtitle(pack)}</p>
        </div>
        <span className="match-badge">{pack.match}%</span>
      </div>

      {pack.specs ? (
        <div className="pack-specs">
          <span className="pack-label">Les 3 spécialités à explorer</span>
          <div className="spec-list">
            {pack.specs.map((spec) => (
              <span className="spec-chip" key={spec}>
                {spec}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <p className="pack-desc">{pack.desc}</p>
      )}

      <div className="pack-examples">
        <span className="pack-label">Exemples de métiers</span>
        <p>{pack.examples}</p>
      </div>

      <button
        type="button"
        className={`like-btn ${liked ? 'active' : ''}`}
        onClick={() => onToggle(pack.id)}
        aria-pressed={liked}
      >
        <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
        {liked ? 'Piste aimée' : `J’aime cette piste +${XP.pack} XP`}
      </button>
    </article>
  );
}

export default function Profil(props) {
  if (!props.profile) {
    return (
      <section className="section">
        <div className="container empty-state">
          <div className="empty-icon">
            <Sparkles size={28} />
          </div>
          <h1>Ton profil t’attend.</h1>
          <p>Réponds à 12 questions + 2 étapes pour découvrir tes pistes de métiers et de filières.</p>
          <button className="btn btn-primary btn-lg" onClick={props.onGoQuiz}>
            Faire le test
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    );
  }
  return <ProfilContent {...props} />;
}

function ProfilContent({ profile, answers, game, onToggleMetier, onTogglePack, onRetake, onGoLycees, onGoMetiers }) {
  const [tab, setTab] = useState(profile.recommendedVoie);
  const [openJob, setOpenJob] = useState(null);
  useEffect(() => {
    setTab(profile.recommendedVoie);
  }, [profile]);

  const topThree = profile.ranked.slice(0, 3);
  const packsByVoie = {
    general: profile.general,
    techno: profile.techno,
    pro: profile.pro,
  };
  const activePacks = packsByVoie[tab] || [];
  const topMeta = DIM_META[profile.top];
  const prefLabel = answers.voiePref ? voiePrefLabel(answers.voiePref) : null;

  return (
    <>
      <section className="section profile-hero-section">
        <div className="container">
          <div className="profile-hero">
            <div className="profile-hero-copy">
              <span className="eyebrow">Mon profil</span>
              <p className="profile-kicker">Ton profil dominant</p>
              <h1>
                {profile.archetype}
                <span className="profile-dot" style={{ background: topMeta.color }} />
              </h1>
              <p className="profile-summary">{profile.summary}</p>
              <div className="profile-top-list">
                {topThree.map((key, index) => {
                  const dim = DIM_META[key];
                  return (
                    <div className="top-dim" key={key}>
                      <span className="top-rank">{index + 1}</span>
                      <span className="top-name">{dim.label}</span>
                      <span className="top-score" style={{ color: dim.color }}>
                        {profile.dims[key]}%
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="profile-actions">
                <button className="btn btn-primary" onClick={onGoLycees}>
                  <MapPin size={17} />
                  Trouver un lycée près de moi
                </button>
                <button className="btn btn-ghost" onClick={onRetake}>
                  <RefreshCw size={16} />
                  Refaire le test
                </button>
              </div>
            </div>

            <div className="profile-bars">
              <div className="profile-bars-head">
                <h2>Tes 6 élans</h2>
                <span>Plus la barre est longue, plus ça te parle.</span>
              </div>
              {profile.dimDetails.map((dim) => (
                <div className="bar-row" key={dim.key}>
                  <div className="bar-label">
                    <span>{dim.label}</span>
                    <strong>{dim.score}%</strong>
                  </div>
                  <div className="bar-track">
                    <i style={{ width: `${Math.max(dim.score, 4)}%`, background: dim.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="profile-dims">
            {topThree.map((key) => {
              const dim = DIM_META[key];
              return (
                <article className="dim-card" key={key}>
                  <span className="dim-pill" style={{ background: dim.color }}>
                    {dim.archetype}
                  </span>
                  <h3>{dim.label}</h3>
                  <p>{dim.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <BriefcaseBusiness size={14} /> Pistes de métiers
            </span>
            <h2>Des métiers qui pourraient te plaire</h2>
            <p>
              C’est un classement selon tes réponses, pas une obligation. Regarde surtout ce qui
              t’attire et ce qui te surprend.
            </p>
          </div>

          <div className="jobs-grid">
            {profile.metiers.map((job) => {
              const liked = game.metiers.includes(job.id);
              return (
                <article className={`job-card ${liked ? 'seen' : ''}`} key={job.id}>
                  <div className="job-top">
                    <span className="job-emoji">{job.emoji}</span>
                    <span className="match-badge soft">{job.match}%</span>
                  </div>
                  <h3>{job.nom}</h3>
                  <p>{job.pitch}</p>
                  <div className="job-salaire">
                    <Banknote size={14} />
                    {typeof job.salaireMin === 'number'
                      ? `${job.salaire} brut / mois`
                      : 'Salaire variable selon l’entreprise'}
                  </div>
                  <div className="job-after">
                    <span>Après la 3ème</span>
                    <p>{job.apres}</p>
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

          <div className="jobs-more">
            <button className="btn btn-outline" onClick={onGoMetiers}>
              <Gamepad2 size={16} />
              Voir tous les métiers et les jeux
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <Route size={14} /> Filières & spécialités
            </span>
            <h2>Quelle voie après la 3ème ?</h2>
            <p>
              {answers.voiePref === 'unsure'
                ? 'Tu ne sais pas encore : compare les trois voies, aucune n’est fermée.'
                : `Tu as indiqué « ${prefLabel} ». Voici comment les trois voies se comparent pour toi.`}
            </p>
          </div>

          <div className="voie-cards">
            {profile.voies.map((voie, index) => {
              const info = VOIE_INFO[voie.id];
              const isTop = index === 0;
              return (
                <article className={`voie-card ${isTop ? 'top' : ''}`} key={voie.id}>
                  <div className="voie-top">
                    <span className="voie-emoji">{info.emoji}</span>
                    {isTop && (
                      <span className="voie-badge">
                        <Sparkles size={13} /> La plus proche de ton profil
                      </span>
                    )}
                  </div>
                  <h3>{info.title}</h3>
                  <p>{info.desc}</p>
                  <div className="voie-score">
                    <div className="bar-track">
                      <i style={{ width: `${Math.max(voie.match, 5)}%` }} />
                    </div>
                    <strong>{voie.match}%</strong>
                  </div>
                  <small>{info.note}</small>
                </article>
              );
            })}
          </div>

          <div className="pack-panel">
            <div className="pack-tabs" role="tablist" aria-label="Choisir une voie">
              {['general', 'techno', 'pro'].map((id) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  className={`pack-tab ${tab === id ? 'active' : ''}`}
                  onClick={() => setTab(id)}
                >
                  {VOIE_INFO[id].emoji} {VOIE_INFO[id].title}
                  {id === profile.recommendedVoie && <span className="tab-dot" />}
                </button>
              ))}
            </div>

            {tab === 'general' && (
              <p className="pack-note">
                Au lycée général, tu choisis 3 enseignements de spécialité en 1ère (tu peux en changer
                en terminale). Toutes les combinaisons ne sont pas proposées dans tous les lycées.
              </p>
            )}
            {tab === 'techno' && (
              <p className="pack-note">
                En voie technologique, tu choisis une série dès la 2de ou la 1ère selon les lycées. Les
                enseignements sont concrets et appliqués.
              </p>
            )}
            {tab === 'pro' && (
              <p className="pack-note">
                En voie professionnelle, tu choisis un métier : CAP en 2 ans ou bac pro en 3 ans, avec
                des périodes de stage. Beaucoup de familles de métiers sont proposées.
              </p>
            )}

            <div className="pack-grid">
              {activePacks.map((pack, index) => (
                <PackCard
                  key={pack.id}
                  pack={pack}
                  featured={tab === profile.recommendedVoie && index === 0}
                  liked={game.packs.includes(pack.id)}
                  onToggle={onTogglePack}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cta">
        <div className="container">
          <div className="cta-band cta-band-green">
            <div>
              <span className="cta-eyebrow">
                <School size={15} /> Prochaine étape
              </span>
              <h2>Et près de chez toi ?</h2>
              <p>
                Renseigne ton adresse ou ton code postal et découvre les lycées autour de toi qui
                proposent la voie qui t’intéresse.
              </p>
            </div>
            <button className="btn btn-light btn-lg" onClick={onGoLycees}>
              <MapPin size={18} />
              Chercher mon lycée
            </button>
          </div>

          <div className="small-note">
            <Compass size={17} />
            <p>
              Ces pistes sont un point de départ, pas un verdict. Un·e conseiller·ère d’orientation
              (psy-EN) ou ton professeur principal peut t’aider à les préciser. Tu peux aussi explorer
              les métiers sur{' '}
              <a href="https://www.onisep.fr/metiers" target="_blank" rel="noreferrer">
                Onisep.fr <ExternalLink size={12} />
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {openJob && (
        <FicheMetier
          job={openJob}
          match={openJob.match}
          liked={game.metiers.includes(openJob.id)}
          onToggle={onToggleMetier}
          onClose={() => setOpenJob(null)}
        />
      )}
    </>
  );
}
