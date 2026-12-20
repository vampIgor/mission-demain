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

const STEPS = [
  {
    num: '01',
    icon: Heart,
    color: '#d9703a',
    bg: '#fbe9dd',
    title: 'Je fais le point sur moi',
    text: '12 questions pour repérer ce que tu aimes faire, tes matières préférées et ta façon de travailler.',
    cta: 'Faire le test',
    action: 'quiz',
  },
  {
    num: '02',
    icon: Sparkles,
    color: '#a8558f',
    bg: '#f7e4f0',
    title: 'Je découvre des métiers',
    text: 'Des jeux, des fiches avec le salaire et les études, et des filières pour y arriver.',
    cta: 'Explorer les métiers',
    action: 'metiers',
  },
  {
    num: '03',
    icon: MapPin,
    color: '#2c9272',
    bg: '#dff1ea',
    title: 'Je trouve mon lycée',
    text: 'Les lycées autour de chez toi, publics ou privés, avec les voies qu’ils proposent.',
    cta: 'Chercher un lycée',
    action: 'lycees',
  },
];

export default function Home({ profile, complete, game, xp, level, goTo, openProfil, openDice }) {
  const quests = questList(game);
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
              Après la 3ème · Ton orientation, sans stress
            </span>
            <h1>
              Trouve ta voie, <em>à ton rythme.</em>
            </h1>
            <p className="hero-lead">
              Tu finis la 3ème et tu ne sais pas encore quoi choisir ? Réponds à quelques questions
              pour mieux te connaître, découvrir des métiers et repérer un lycée près de chez toi.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={openProfil}>
                {complete ? 'Revoir mon profil' : 'Faire le test'}
                <ArrowRight size={18} />
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => goTo('lycees')}>
                <MapPin size={18} />
                Voir les lycées
              </button>
            </div>
            <ul className="hero-trust">
              <li>
                <Check size={15} /> Gratuit, sans compte
              </li>
              <li>
                <Check size={15} /> 3 minutes
              </li>
              <li>
                <Check size={15} /> Tes réponses restent sur ton appareil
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
                  <small>MON CAP</small>
                  <strong>Après la 3ème</strong>
                </div>
                <span className="cap-badge">En chemin</span>
              </div>
              <div className="cap-steps">
                <div className="cap-step done">
                  <span className="cap-step-num">
                    <Check size={14} />
                  </span>
                  <div>
                    <strong>Mieux me connaître</strong>
                    <small>Quiz terminé</small>
                  </div>
                </div>
                <div className="cap-step current">
                  <span className="cap-step-num">2</span>
                  <div>
                    <strong>Explorer les métiers</strong>
                    <small>Des pistes qui me ressemblent</small>
                  </div>
                </div>
                <div className="cap-step">
                  <span className="cap-step-num">3</span>
                  <div>
                    <strong>Choisir mon lycée</strong>
                    <small>Près de chez moi</small>
                  </div>
                </div>
              </div>
              <div className="cap-meter">
                <div className="cap-meter-label">
                  <span>Mon profil</span>
                  <span>2 étapes sur 3</span>
                </div>
                <div className="cap-meter-track">
                  <i />
                </div>
              </div>
            </div>
            <div className="float-chip chip-1">
              <GraduationCap size={15} />
              {profile ? `Profil : ${profile.archetype}` : '10 filières à découvrir'}
            </div>
            <div className="float-chip chip-2">
              <MapPin size={15} />
              Lycées autour de toi
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Comment ça marche ?</span>
            <h2>Trois étapes, pas une de plus.</h2>
            <p>Tu peux faire les étapes dans l’ordre, ou piocher celle qui t’aide le plus aujourd’hui.</p>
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
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <button className="text-link" onClick={() => handleStep(step.action)}>
                    {step.cta}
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
                <span className="eyebrow">Ta progression</span>
                <h2>
                  Niveau {level.index + 1} · {level.name}
                </h2>
                <div className="game-band-bar">
                  <div className="game-xp-track" role="progressbar" aria-valuenow={level.progress} aria-valuemin={0} aria-valuemax={100}>
                    <i style={{ width: `${Math.max(level.progress, 3)}%` }} />
                  </div>
                  <span>
                    {xp} XP gagnés
                    {level.isMax ? ' · niveau maximum atteint !' : ` · encore ${level.toNext} XP avant le niveau suivant`}
                  </span>
                </div>
              </div>
            </div>
            <div className="game-band-right">
              <p>
                <strong>
                  {doneQuests} quête{doneQuests > 1 ? 's' : ''} terminée{doneQuests > 1 ? 's' : ''} sur {quests.length}
                </strong>
                {nextQuest
                  ? `. Prochaine étape : ${nextQuest.title.charAt(0).toLowerCase()}${nextQuest.title.slice(1)}.`
                  : '. Tout est fait, bravo !'}
              </p>
              <div className="game-band-actions">
                <button className="btn btn-primary" onClick={() => goTo('quetes')}>
                  Voir mes quêtes
                  <ArrowRight size={16} />
                </button>
                <button className="btn btn-ghost" onClick={() => (openDice ? openDice() : goTo('quetes'))}>
                  <Dice5 size={16} />
                  Lancer le dé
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
              <h2>Tu te sens perdu·e ? C’est normal.</h2>
              <p>
                Choisir après la 3ème, ça se prépare et ça se discute. Parle de tes pistes à ton
                professeur principal, au psy-EN (conseiller d’orientation) ou au CIO de ton secteur. Les
                portes ouvertes des lycées sont aussi un bon moyen de voir sur place.
              </p>
              <div className="help-links">
                <a
                  className="text-link"
                  href="https://www.onisep.fr/formation/apres-la-classe-de-3eme"
                  target="_blank"
                  rel="noreferrer"
                >
                  Les formations après la 3ème sur Onisep
                  <ExternalLink size={15} />
                </a>
                <a
                  className="text-link"
                  href="https://www.onisep.fr/metiers"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explorer les métiers sur Onisep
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
              <h2>On commence ?</h2>
              <p>Le test prend 3 minutes. Tu peux le refaire autant de fois que tu veux.</p>
            </div>
            <button className="btn btn-light btn-lg" onClick={() => goTo('quiz')}>
              <Sparkles size={18} />
              Faire le test
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
