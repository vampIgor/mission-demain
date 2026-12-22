import {
  ArrowRight,
  Check,
  Dice5,
  ExternalLink,
  GraduationCap,
  Heart,
  MapPin,
  MessageCircle,
  MousePointerClick,
  Route,
  Sparkles,
} from 'lucide-react';
import { questList } from '../lib/game.js';
import { useT } from '../lib/i18n.jsx';

const STEPS = [
  {
    num: '01',
    key: 'quiz',
    icon: Heart,
    color: '#d9703a',
    bg: '#fbe9dd',
    action: 'quiz',
  },
  {
    num: '02',
    key: 'metiers',
    icon: Sparkles,
    color: '#a8558f',
    bg: '#f7e4f0',
    action: 'metiers',
  },
  {
    num: '03',
    key: 'lycees',
    icon: MapPin,
    color: '#2c9272',
    bg: '#dff1ea',
    action: 'lycees',
  },
];

export default function Home({ profile, complete, game, xp, level, goTo, openProfil, openDice }) {
  const t = useT();
  const quests = questList(game, t);
  const doneQuests = quests.filter((quest) => quest.done).length;
  const nextQuest = quests.find((quest) => !quest.done);

  const handleStep = (action) => {
    if (action === 'quiz') goTo('quiz');
    else if (action === 'profil') openProfil();
    else if (action === 'metiers') goTo('metiers');
    else goTo('lycees');
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <GraduationCap size={15} />
              {t('home.hero.eyebrow')}
            </span>
            <h1>
              {t('home.hero.title')} <em>{t('home.hero.titleEm')}</em>
            </h1>
            <p className="hero-lead">{t('home.hero.lead')}</p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={openProfil}>
                {complete ? t('home.hero.reviewProfile') : t('home.hero.startTest')}
                <ArrowRight size={18} />
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => goTo('lycees')}>
                <MapPin size={18} />
                {t('home.hero.seeLycees')}
              </button>
            </div>
            <ul className="hero-trust">
              <li>
                <Check size={15} /> {t('home.hero.trustFree')}
              </li>
              <li>
                <Check size={15} /> {t('home.hero.trustTime')}
              </li>
              <li>
                <Check size={15} /> {t('home.hero.trustLocal')}
              </li>
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-blob" />
            <div className="cap-card">
              <div className="cap-card-top">
                <span className="cap-logo">
                  <Route size={19} />
                </span>
                <div>
                  <small>{t('home.cap.title')}</small>
                  <strong>{t('home.cap.subtitle')}</strong>
                </div>
                <span className="cap-badge">{t('home.cap.badge')}</span>
              </div>
              <div className="cap-steps">
                <div className="cap-step done">
                  <span className="cap-step-num">
                    <Check size={14} />
                  </span>
                  <div>
                    <strong>{t('home.cap.step1')}</strong>
                    <small>{t('home.cap.step1Sub')}</small>
                  </div>
                </div>
                <div className="cap-step current">
                  <span className="cap-step-num">2</span>
                  <div>
                    <strong>{t('home.cap.step2')}</strong>
                    <small>{t('home.cap.step2Sub')}</small>
                  </div>
                </div>
                <div className="cap-step">
                  <span className="cap-step-num">3</span>
                  <div>
                    <strong>{t('home.cap.step3')}</strong>
                    <small>{t('home.cap.step3Sub')}</small>
                  </div>
                </div>
              </div>
              <div className="cap-meter">
                <div className="cap-meter-label">
                  <span>{t('home.cap.profile')}</span>
                  <span>{t('home.cap.progress')}</span>
                </div>
                <div className="cap-meter-track">
                  <i />
                </div>
              </div>
            </div>
            <div className="float-chip chip-1">
              <GraduationCap size={15} />
              {profile
                ? t('home.chip.profile', { archetype: t(`donnees.dim.${profile.top}.archetype`) })
                : t('home.chip.filieres')}
            </div>
            <div className="float-chip chip-2">
              <MapPin size={15} />
              {t('home.chip.lycees')}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t('home.how.eyebrow')}</span>
            <h2>{t('home.how.title')}</h2>
            <p>{t('home.how.lead')}</p>
          </div>

          <div className="steps-grid">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article className="step-card" key={step.num}>
                  <div className="step-top">
                    <span className="step-icon" style={{ background: step.bg, color: step.color }}>
                      <Icon size={22} />
                    </span>
                    <span className="step-num">{step.num}</span>
                  </div>
                  <h3>{t(`home.step.${step.key}.title`)}</h3>
                  <p>{t(`home.step.${step.key}.text`)}</p>
                  <button className="text-link" onClick={() => handleStep(step.action)}>
                    {t(`home.step.${step.key}.cta`)}
                    <ArrowRight size={16} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="game-band">
            <div className="game-band-left">
              <span className="game-level-emoji" aria-hidden="true">
                {level.emoji}
              </span>
              <div>
                <span className="eyebrow">{t('home.game.progress')}</span>
                <h2>{t('home.game.level', { level: level.index + 1, name: level.name })}</h2>
                <div className="game-band-bar">
                  <div className="game-xp-track" role="progressbar" aria-valuenow={level.progress} aria-valuemin={0} aria-valuemax={100}>
                    <i style={{ width: `${Math.max(level.progress, 3)}%` }} />
                  </div>
                  <span>
                    {t('home.game.xp', { xp })}
                    {level.isMax
                      ? t('home.game.max')
                      : t('home.game.next', { toNext: level.toNext })}
                  </span>
                </div>
              </div>
            </div>
            <div className="game-band-right">
              <p>
                <strong>
                  {t('home.game.questsDone', { count: doneQuests, total: quests.length })}
                </strong>
                {nextQuest
                  ? t('home.game.nextStep', {
                      title: `${nextQuest.title.charAt(0).toLowerCase()}${nextQuest.title.slice(1)}`,
                    })
                  : t('home.game.allDone')}
              </p>
              <div className="game-band-actions">
                <button className="btn btn-primary" onClick={() => goTo('quetes')}>
                  {t('home.game.viewQuests')}
                  <ArrowRight size={16} />
                </button>
                <button className="btn btn-ghost" onClick={() => (openDice ? openDice() : goTo('quetes'))}>
                  <Dice5 size={16} />
                  {t('home.game.rollDice')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="help-banner">
            <div className="help-banner-icon">
              <MessageCircle size={24} />
            </div>
            <div className="help-banner-text">
              <h2>{t('home.help.title')}</h2>
              <p>{t('home.help.text')}</p>
              <div className="help-links">
                <a
                  className="text-link"
                  href="https://www.onisep.fr/formation"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('home.help.linkFormations')}
                  <ExternalLink size={15} />
                </a>
                <a
                  className="text-link"
                  href="https://www.onisep.fr/metiers"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('home.help.linkMetiers')}
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
            <MousePointerClick size={70} className="help-banner-deco" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="section section-cta">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>{t('home.cta.title')}</h2>
              <p>{t('home.cta.text')}</p>
            </div>
            <button className="btn btn-light btn-lg" onClick={() => goTo('quiz')}>
              <Sparkles size={18} />
              {t('home.cta.button')}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
