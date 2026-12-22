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
import { XP } from '../lib/game.js';
import { useT } from '../lib/i18n.jsx';
import { localiserMetier, localiserPack } from '../lib/localiser.js';
import FicheMetier from './FicheMetier.jsx';

const VOIE_INFO = {
  general: { emoji: '📚' },
  techno: { emoji: '🧪' },
  pro: { emoji: '🔨' },
};

function packSubtitle(pack) {
  return pack.full || pack.tagline || '';
}

function PackCard({ pack, featured, liked, onToggle }) {
  const t = useT();
  const p = localiserPack(pack, t);
  return (
    <article className={`pack-card ${featured ? 'featured' : ''} ${liked ? 'liked' : ''}`}>
      <div className="pack-head">
        <div>
          {featured && <span className="pack-star">{t('profil.packs.featured')}</span>}
          <h4>{p.nom}</h4>
          <p className="pack-sub">{packSubtitle(p)}</p>
        </div>
        <span className="match-badge">{p.match}%</span>
      </div>

      {p.specs ? (
        <div className="pack-specs">
          <span className="pack-label">{t('profil.packs.specs')}</span>
          <div className="spec-list">
            {p.specs.map((spec) => (
              <span className="spec-chip" key={spec}>
                {spec}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <p className="pack-desc">{p.desc}</p>
      )}

      <div className="pack-examples">
        <span className="pack-label">{t('profil.packs.examples')}</span>
        <p>{p.examples}</p>
      </div>

      <button
        type="button"
        className={`like-btn ${liked ? 'active' : ''}`}
        onClick={() => onToggle(pack.id)}
        aria-pressed={liked}
      >
        <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
        {liked ? t('profil.packs.liked') : t('profil.packs.like', { xp: XP.pack })}
      </button>
    </article>
  );
}

export default function Profil(props) {
  const t = useT();
  if (!props.profile) {
    return (
      <section className="section">
        <div className="container empty-state">
          <div className="empty-icon">
            <Sparkles size={28} />
          </div>
          <h1>{t('profil.empty.title')}</h1>
          <p>{t('profil.empty.text')}</p>
          <button className="btn btn-primary btn-lg" onClick={props.onGoQuiz}>
            {t('profil.empty.cta')}
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    );
  }
  return <ProfilContent {...props} />;
}

function ProfilContent({ profile, answers, game, onToggleMetier, onTogglePack, onRetake, onGoLycees, onGoMetiers }) {
  const t = useT();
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
  const prefLabel = answers.voiePref ? t(`donnees.quiz.voiePrefs.${answers.voiePref}.label`) : null;

  return (
    <>
      <section className="section profile-hero-section">
        <div className="container">
          <div className="profile-hero">
            <div className="profile-hero-copy">
              <span className="eyebrow">{t('profil.hero.eyebrow')}</span>
              <p className="profile-kicker">{t('profil.hero.kicker')}</p>
              <h1>
                {t(`donnees.dim.${profile.top}.archetype`)}
                <span className="profile-dot" style={{ background: topMeta.color }} />
              </h1>
              <p className="profile-summary">{t(`donnees.dim.${profile.top}.summary`)}</p>
              <div className="profile-top-list">
                {topThree.map((key, index) => {
                  const dim = DIM_META[key];
                  return (
                    <div className="top-dim" key={key}>
                      <span className="top-rank">{index + 1}</span>
                      <span className="top-name">{t(`donnees.dim.${key}.label`)}</span>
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
                  {t('profil.hero.findLycee')}
                </button>
                <button className="btn btn-ghost" onClick={onRetake}>
                  <RefreshCw size={16} />
                  {t('profil.hero.retake')}
                </button>
              </div>
            </div>

            <div className="profile-bars">
              <div className="profile-bars-head">
                <h2>{t('profil.hero.barsTitle')}</h2>
                <span>{t('profil.hero.barsHint')}</span>
              </div>
              {profile.dimDetails.map((dim) => (
                <div className="bar-row" key={dim.key}>
                  <div className="bar-label">
                    <span>{t(`donnees.dim.${dim.key}.label`)}</span>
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
                    {t(`donnees.dim.${key}.archetype`)}
                  </span>
                  <h3>{t(`donnees.dim.${key}.label`)}</h3>
                  <p>{t(`donnees.dim.${key}.desc`)}</p>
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
              <BriefcaseBusiness size={14} /> {t('profil.jobs.eyebrow')}
            </span>
            <h2>{t('profil.jobs.title')}</h2>
            <p>{t('profil.jobs.text')}</p>
          </div>

          <div className="jobs-grid">
            {profile.metiers.map((baseJob) => {
              const job = localiserMetier(baseJob, t);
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
                      ? t('profil.jobs.salary', { salaire: job.salaire })
                      : t('profil.jobs.salaryVariable')}
                  </div>
                  <div className="job-after">
                    <span>{t('profil.jobs.after')}</span>
                    <p>{job.apres}</p>
                  </div>
                  <div className="job-card-actions">
                    <button
                      type="button"
                      className="explore-btn"
                      onClick={() => setOpenJob(job)}
                      aria-label={t('profil.jobs.seeSheetAria', { nom: job.nom })}
                    >
                      <BookOpen size={15} /> {t('profil.jobs.seeSheet')}
                    </button>
                    <button
                      type="button"
                      className={`explore-btn fav ${liked ? 'done' : ''}`}
                      onClick={() => onToggleMetier(job.id)}
                      aria-pressed={liked}
                    >
                      <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
                      {liked ? t('profil.jobs.liked') : t('profil.jobs.like', { xp: XP.metier })}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="jobs-more">
            <button className="btn btn-outline" onClick={onGoMetiers}>
              <Gamepad2 size={16} />
              {t('profil.jobs.more')}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <Route size={14} /> {t('profil.voies.eyebrow')}
            </span>
            <h2>{t('profil.voies.title')}</h2>
            <p>
              {answers.voiePref === 'unsure'
                ? t('profil.voies.unsure')
                : t('profil.voies.pref', { pref: prefLabel })}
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
                        <Sparkles size={13} /> {t('profil.voies.badge')}
                      </span>
                    )}
                  </div>
                  <h3>{t(`profil.voies.info.${voie.id}.title`)}</h3>
                  <p>{t(`profil.voies.info.${voie.id}.desc`)}</p>
                  <div className="voie-score">
                    <div className="bar-track">
                      <i style={{ width: `${Math.max(voie.match, 5)}%` }} />
                    </div>
                    <strong>{voie.match}%</strong>
                  </div>
                  <small>{t(`profil.voies.info.${voie.id}.note`)}</small>
                </article>
              );
            })}
          </div>

          <div className="pack-panel">
            <div className="pack-tabs" role="tablist" aria-label={t('profil.voies.tablistAria')}>
              {['general', 'techno', 'pro'].map((id) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  className={`pack-tab ${tab === id ? 'active' : ''}`}
                  onClick={() => setTab(id)}
                >
                  {VOIE_INFO[id].emoji} {t(`profil.voies.info.${id}.title`)}
                  {id === profile.recommendedVoie && <span className="tab-dot" />}
                </button>
              ))}
            </div>

            {tab === 'general' && <p className="pack-note">{t('profil.voies.notes.general')}</p>}
            {tab === 'techno' && <p className="pack-note">{t('profil.voies.notes.techno')}</p>}
            {tab === 'pro' && <p className="pack-note">{t('profil.voies.notes.pro')}</p>}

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
                <School size={15} /> {t('profil.cta.eyebrow')}
              </span>
              <h2>{t('profil.cta.title')}</h2>
              <p>{t('profil.cta.text')}</p>
            </div>
            <button className="btn btn-light btn-lg" onClick={onGoLycees}>
              <MapPin size={18} /> {t('profil.cta.button')}
            </button>
          </div>

          <div className="small-note">
            <Compass size={17} />
            <p>
              {t('profil.note.before')}{' '}
              <a href="https://www.onisep.fr/metiers" target="_blank" rel="noreferrer">
                {t('profil.note.link')} <ExternalLink size={12} />
              </a>
              {t('profil.note.after')}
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
