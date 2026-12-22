import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  BookOpen,
  Check,
  Dice5,
  Heart,
  Lock,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import FicheMetier from './FicheMetier.jsx';
import {
  badgeList,
  levelInfo,
  pickMission,
  pickRandomMetier,
  questList,
  XP,
  xpTotal,
} from '../lib/game.js';
import { useT } from '../lib/i18n.jsx';
import { localiserMetier } from '../lib/localiser.js';

const PIP_MAP = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function DieFace({ value }) {
  const t = useT();
  const pips = PIP_MAP[value] || PIP_MAP[1];
  return (
    <div className="die" aria-label={t('quetes.die.aria', { value })}>
      {Array.from({ length: 9 }, (_, index) => (
        <span key={index} className={pips.includes(index) ? 'pip on' : 'pip'} />
      ))}
    </div>
  );
}

export default function Quetes({ game, onCompleteMission, onNavigate, onToggleMetier }) {
  const t = useT();
  const xp = useMemo(() => xpTotal(game), [game]);
  const level = useMemo(() => levelInfo(xp, t), [xp, t]);
  const quests = useMemo(() => questList(game, t), [game, t]);
  const badges = useMemo(() => badgeList(game, xp, t), [game, xp, t]);
  const doneQuests = quests.filter((quest) => quest.done).length;
  const unlockedBadges = badges.filter((badge) => badge.unlocked).length;
  const nextQuest = quests.find((quest) => !quest.done);

  const [face, setFace] = useState(5);
  const [rolling, setRolling] = useState(false);
  const [result, setResult] = useState(null);
  const [openJob, setOpenJob] = useState(null);
  const timers = useRef([]);
  const resultRef = useRef(null);

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  // Après le lancer, on amène la mission et le métier surprise à l'écran.
  useEffect(() => {
    if (!result || !resultRef.current) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    resultRef.current.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, [result]);

  const roll = () => {
    if (rolling) return;
    setRolling(true);
    setResult(null);
    const shuffle = setInterval(() => {
      setFace(1 + Math.floor(Math.random() * 6));
    }, 85);
    const stop = setTimeout(() => {
      clearInterval(shuffle);
      const finalFace = 1 + Math.floor(Math.random() * 6);
      setFace(finalFace);
      setResult({
        face: finalFace,
        mission: pickMission(game.missions),
        metier: pickRandomMetier(),
      });
      setRolling(false);
    }, 850);
    timers.current.push(stop);
  };

  const mission = result?.mission;
  const missionDone = mission ? game.missions.includes(mission.id) : false;
  const surprise = useMemo(
    () => (result ? localiserMetier(result.metier, t) : null),
    [result, t]
  );

  return (
    <>
      <section className="section game-hero-section">
        <div className="container">
          <div className="game-hero">
            <div className="game-hero-copy">
              <span className="eyebrow">
                <Trophy size={14} /> {t('quetes.hero.eyebrow')}
              </span>
              <p className="profile-kicker">{t('quetes.hero.kicker')}</p>
              <h1>
                {t('quetes.hero.title', { level: level.index + 1, name: level.name })}{' '}
                <span aria-hidden="true">{level.emoji}</span>
              </h1>
              <p className="profile-summary">{t('quetes.hero.text')}</p>
              <div className="game-xp">
                <div className="game-xp-label">
                  <span>
                    <strong>{t('quetes.hero.xpValue', { xp })}</strong> {t('quetes.hero.xpLabel')}
                  </span>
                  <span>
                    {level.isMax
                      ? t('quetes.hero.max')
                      : t('quetes.hero.toNext', { xp: level.toNext, next: levelInfo(level.next, t).name })}
                  </span>
                </div>
                <div className="game-xp-track" role="progressbar" aria-valuenow={level.progress} aria-valuemin={0} aria-valuemax={100}>
                  <i style={{ width: `${Math.max(level.progress, 3)}%` }} />
                </div>
              </div>
            </div>

            <div className="game-stats">
              <div className="game-stat">
                <strong>{doneQuests}/{quests.length}</strong>
                <span>{t('quetes.stats.quests')}</span>
              </div>
              <div className="game-stat">
                <strong>{unlockedBadges}/{badges.length}</strong>
                <span>{t('quetes.stats.badges')}</span>
              </div>
              <div className="game-stat">
                <strong>{game.missions.length}</strong>
                <span>{t('quetes.stats.missions')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <Star size={14} /> {t('quetes.board.eyebrow')}
            </span>
            <h2>{t('quetes.board.title')}</h2>
            <p>{t('quetes.board.text')}</p>
          </div>

          {nextQuest && (
            <div className="next-quest top">
              <Sparkles size={17} />
              <p>
                <strong>{t('quetes.board.next')}</strong> {nextQuest.title}.
              </p>
            </div>
          )}

          <div className="quest-list">
            {quests.map((quest) => {
              const isNext = nextQuest && quest.id === nextQuest.id;
              return (
              <article className={`quest-card ${quest.done ? 'done' : ''} ${isNext ? 'next' : ''}`} key={quest.id}>
                <span className="quest-emoji" aria-hidden="true">
                  {quest.done ? <Check size={20} /> : quest.emoji}
                </span>
                <div className="quest-main">
                  <div className="quest-title-row">
                    <h3>
                      {quest.title}
                      {isNext && <span className="quest-next-badge">{t('quetes.board.nextBadge')}</span>}
                    </h3>
                    <span className="quest-xp">+{quest.xp} XP</span>
                  </div>
                  <p>{quest.hint}</p>
                  <div className="quest-progress">
                    <div className="quest-track">
                      <i style={{ width: `${Math.max(quest.progress, 3)}%` }} />
                    </div>
                    <span>
                      {quest.value}/{quest.target}
                    </span>
                  </div>
                </div>
                <button
                  className={`btn btn-small ${quest.done ? 'btn-outline' : 'btn-primary'} quest-cta`}
                  onClick={() => onNavigate(quest.view)}
                >
                  {quest.done ? t('quetes.board.review') : quest.cta}
                  <ArrowRight size={14} />
                </button>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="dice-band">
            <div className="dice-copy">
              <span className="cta-eyebrow">
                <Dice5 size={15} /> {t('quetes.diceBand.eyebrow')}
              </span>
              <h2>{t('quetes.diceBand.title')}</h2>
              <p>{t('quetes.diceBand.text')}</p>
              <button className="btn btn-light btn-lg" onClick={roll} disabled={rolling}>
                <Dice5 size={18} className={rolling ? 'spin' : ''} />
                {rolling ? t('quetes.die.rolling') : result ? t('quetes.die.reroll') : t('quetes.die.roll')}
              </button>
            </div>

            <div className="dice-stage">
              <div className={`die-wrap ${rolling ? 'rolling' : ''}`}>
                <DieFace value={face} />
              </div>
              <span className="dice-hint">
                {rolling
                  ? t('quetes.die.rollingHint')
                  : result
                    ? t('quetes.die.resultHint', { face: result.face })
                    : t('quetes.die.readyHint')}
              </span>
            </div>
          </div>

          {mission && (
            <div className="dice-result" ref={resultRef}>
              <div className="mission-card">
                <div className="mission-head">
                  <span className="mission-emoji" aria-hidden="true">
                    {mission.emoji}
                  </span>
                  <div>
                    <span className="pack-label">{t('quetes.mission.label')}</span>
                    <h3>{t(`donnees.missions.${mission.id}.title`)}</h3>
                  </div>
                </div>
                <p>{t(`donnees.missions.${mission.id}.text`)}</p>
                {missionDone ? (
                  <span className="mission-done">
                    <Check size={15} /> {t('quetes.mission.done')}
                  </span>
                ) : (
                  <button
                    className="btn btn-small btn-primary"
                    onClick={() => onCompleteMission(mission.id)}
                  >
                    <Check size={15} />
                    {t('quetes.mission.complete', { xp: XP.mission })}
                  </button>
                )}
              </div>

              <div className="mission-card random-job">
                <div className="mission-head">
                  <span className="mission-emoji" aria-hidden="true">
                    {surprise.emoji}
                  </span>
                  <div>
                    <span className="pack-label">{t('quetes.surprise.label')}</span>
                    <h3>{surprise.nom}</h3>
                  </div>
                </div>
                <p>{surprise.pitch}</p>
                <div className="job-salaire">
                  <Banknote size={14} />
                  {typeof surprise.salaireMin === 'number'
                    ? t('quetes.surprise.salary', { salaire: surprise.salaire })
                    : t('quetes.surprise.salaryVariable')}
                </div>
                <div className="job-after">
                  <span>{t('quetes.surprise.after')}</span>
                  <p>{surprise.apres}</p>
                </div>
                <div className="job-card-actions">
                  <button
                    type="button"
                    className="explore-btn"
                    onClick={() => setOpenJob(surprise)}
                  >
                    <BookOpen size={15} /> {t('quetes.surprise.seeSheet')}
                  </button>
                  {onToggleMetier && (
                    <button
                      type="button"
                      className={`explore-btn fav ${game.metiers.includes(surprise.id) ? 'done' : ''}`}
                      onClick={() => onToggleMetier(surprise.id)}
                      aria-pressed={game.metiers.includes(surprise.id)}
                    >
                      <Heart
                        size={15}
                        fill={game.metiers.includes(surprise.id) ? 'currentColor' : 'none'}
                      />
                      {game.metiers.includes(surprise.id)
                        ? t('quetes.surprise.liked')
                        : t('quetes.surprise.like', { xp: XP.metier })}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head left">
            <span className="eyebrow">
              <Trophy size={14} /> {t('quetes.badges.eyebrow')}
            </span>
            <h2>{t('quetes.badges.title')}</h2>
            <p>{t('quetes.badges.text')}</p>
          </div>

          <div className="badge-grid">
            {badges.map((badge) => (
              <article className={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`} key={badge.id}>
                <span className="badge-emoji" aria-hidden="true">
                  {badge.unlocked ? badge.emoji : <Lock size={18} />}
                </span>
                <strong>{badge.label}</strong>
                <small>{badge.desc}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      {openJob && (
        <FicheMetier
          job={openJob}
          liked={game.metiers.includes(openJob.id)}
          onToggle={onToggleMetier}
          onClose={() => setOpenJob(null)}
        />
      )}
    </>
  );
}
