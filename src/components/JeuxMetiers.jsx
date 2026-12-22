import { useMemo, useState } from 'react';
import { ArrowRight, Check, Gamepad2, RefreshCw, X } from 'lucide-react';
import { METIERS } from '../data/metiers.js';
import { XP } from '../lib/game.js';
import { useT } from '../lib/i18n.jsx';
import { localiserMetiers } from '../lib/localiser.js';

const ROUND_SIZE = 5;

const GAMES = [
  { id: 'devine', labelKey: 'jeux.games.devine', emoji: '🕵️' },
  { id: 'vraifaux', labelKey: 'jeux.games.vraifaux', emoji: '⚖️' },
  { id: 'duel', labelKey: 'jeux.games.duel', emoji: '💰' },
];

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function sample(list, count) {
  return shuffle(list).slice(0, count);
}

function lowerFirst(text) {
  return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

function buildDevine(t, jobs) {
  const picked = sample(jobs, ROUND_SIZE);
  return picked.map((job) => {
    const wrong = sample(
      jobs.filter((item) => item.id !== job.id && item.pitch !== job.pitch),
      3
    );
    return {
      type: 'devine',
      job,
      prompt: t('jeux.prompts.devine'),
      clue: job.pitch,
      options: shuffle([job, ...wrong]).map((item) => ({ id: item.id, label: item.nom })),
      answer: job.id,
      explain: `${job.emoji} ${job.nom} : ${job.pitch}`,
    };
  });
}

function buildVraiFaux(t, jobs) {
  const withSalary = jobs.filter((job) => typeof job.salaireMin === 'number');
  const questions = [];
  const used = new Set();

  while (questions.length < ROUND_SIZE) {
    const job = sample(
      jobs.filter((item) => !used.has(item.id)),
      1
    )[0];
    if (!job) break;
    used.add(job.id);
    const isTrue = Math.random() < 0.5;
    const useSalary = typeof job.salaireMin === 'number' && Math.random() < 0.5;

    if (useSalary) {
      if (isTrue) {
        questions.push({
          type: 'vf',
          prompt: t('jeux.prompts.vfSalary', {
            nom: lowerFirst(job.nom),
            salaire: job.salaire,
          }),
          answer: true,
          explain: t('jeux.explain.salaryTrue', { salaire: job.salaire }),
        });
      } else {
        const other = sample(
          withSalary.filter(
            (item) => item.id !== job.id && Math.abs(item.salaireMin - job.salaireMin) >= 300
          ),
          1
        )[0];
        if (!other) continue;
        questions.push({
          type: 'vf',
          prompt: t('jeux.prompts.vfSalary', {
            nom: lowerFirst(job.nom),
            salaire: other.salaire,
          }),
          answer: false,
          explain: t('jeux.explain.salaryFalse', {
            salaire: job.salaire,
            other: other.salaire,
          }),
        });
      }
    } else if (isTrue) {
      questions.push({
        type: 'vf',
        prompt: t('jeux.prompts.vfAfter', {
          nom: lowerFirst(job.nom),
          apres: job.apres,
        }),
        answer: true,
        explain: t('jeux.explain.afterTrue', { apres: job.apres }),
      });
    } else {
      const other = sample(
        jobs.filter((item) => item.id !== job.id && item.apres !== job.apres),
        1
      )[0];
      if (!other) continue;
      questions.push({
        type: 'vf',
        prompt: t('jeux.prompts.vfAfter', {
          nom: lowerFirst(job.nom),
          apres: other.apres,
        }),
        answer: false,
        explain: t('jeux.explain.afterFalse', {
          nom: other.nom,
          job: job.nom,
          apres: job.apres,
        }),
      });
    }
  }
  return questions;
}

function buildDuel(t, jobs) {
  const withSalary = jobs.filter((job) => typeof job.salaireMin === 'number');
  const questions = [];
  const used = new Set();

  while (questions.length < ROUND_SIZE) {
    const pair = sample(
      withSalary.filter((job) => !used.has(job.id)),
      2
    );
    if (pair.length < 2) break;
    if (pair[0].salaireMin === pair[1].salaireMin) continue;
    pair.forEach((job) => used.add(job.id));
    const [winner, loser] = [...pair].sort((a, b) => b.salaireMin - a.salaireMin);
    questions.push({
      type: 'duel',
      prompt: t('jeux.prompts.duel'),
      options: shuffle(pair).map((job) => ({
        id: job.id,
        label: job.nom,
        emoji: job.emoji,
      })),
      answer: winner.id,
      explain: t('jeux.explain.duel', {
        winnerEmoji: winner.emoji,
        winner: winner.nom,
        winnerSalaire: winner.salaire,
        loserSalaire: loser.salaire,
        loser: loser.nom,
      }),
    });
  }
  return questions;
}

function buildRound(gameId, t, jobs) {
  if (gameId === 'vraifaux') return buildVraiFaux(t, jobs);
  if (gameId === 'duel') return buildDuel(t, jobs);
  return buildDevine(t, jobs);
}

export default function JeuxMetiers({ game, onPlayed, onToggleMetier }) {
  const t = useT();
  const [active, setActive] = useState('devine');
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [earned, setEarned] = useState(false);

  const jobs = useMemo(() => localiserMetiers(METIERS, t), [t]);
  const round = useMemo(() => buildRound(active, t, jobs), [active, seed, t, jobs]);
  const question = round[index] || null;

  const restart = (gameId = active) => {
    setActive(gameId);
    setSeed((value) => value + 1);
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
    setEarned(false);
  };

  const answer = (choice) => {
    if (picked != null || !question) return;
    const correct =
      question.type === 'vf' ? choice === question.answer : choice === question.answer;
    setPicked(choice);
    if (correct) setScore((value) => value + 1);
  };

  const next = () => {
    if (index + 1 >= round.length) {
      setFinished(true);
      setEarned(!(game.jeux || []).includes(active));
      onPlayed(active);
      return;
    }
    setIndex((value) => value + 1);
    setPicked(null);
  };

  const isCorrect = picked != null && picked === question?.answer;

  return (
    <div className="games-card">
      <div className="games-head">
        <div>
          <span className="eyebrow">
            <Gamepad2 size={14} /> {t('jeux.head.eyebrow')}
          </span>
          <h2>{t('jeux.head.title')}</h2>
          <p>{t('jeux.head.text')}</p>
        </div>
      </div>

      <div className="games-tabs" role="tablist" aria-label={t('jeux.tabsAria')}>
        {GAMES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active === item.id}
            className={`games-tab ${active === item.id ? 'active' : ''}`}
            onClick={() => restart(item.id)}
          >
            <span aria-hidden="true">{item.emoji}</span>
            {t(item.labelKey)}
            {(game.jeux || []).includes(item.id) && <Check size={14} />}
          </button>
        ))}
      </div>

      {!question && !finished && <p className="game-feedback">{t('jeux.failed')}</p>}

      {question && !finished && (
        <div className="game-stage">
          <div className="game-progress-row">
            <span>{t('jeux.progress', { current: index + 1, total: round.length })}</span>
            <span>{t('jeux.score', { score })}</span>
          </div>
          <div className="game-track">
            <i style={{ width: `${Math.round((index / round.length) * 100)}%` }} />
          </div>

          {question.type === 'devine' && <p className="game-clue">« {question.clue} »</p>}
          <h3 className="game-question">{question.prompt}</h3>

          {question.type === 'vf' ? (
            <div className="game-options two">
              {[
                { value: true, label: t('jeux.true') },
                { value: false, label: t('jeux.false') },
              ].map((option) => {
                const chosen = picked === option.value;
                const right = picked != null && option.value === question.answer;
                const wrong = chosen && option.value !== question.answer;
                return (
                  <button
                    key={option.label}
                    type="button"
                    className={`game-option ${right ? 'right' : ''} ${wrong ? 'wrong' : ''} ${
                      chosen ? 'chosen' : ''
                    }`}
                    onClick={() => answer(option.value)}
                    disabled={picked != null}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className={`game-options ${question.type === 'duel' ? 'two' : 'four'}`}>
              {question.options.map((option) => {
                const chosen = picked === option.id;
                const right = picked != null && option.id === question.answer;
                const wrong = chosen && option.id !== question.answer;
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`game-option ${right ? 'right' : ''} ${wrong ? 'wrong' : ''} ${
                      chosen ? 'chosen' : ''
                    }`}
                    onClick={() => answer(option.id)}
                    disabled={picked != null}
                  >
                    {option.emoji && (
                      <span className="game-option-emoji" aria-hidden="true">
                        {option.emoji}
                      </span>
                    )}
                    <span>{option.label}</span>
                    {option.salaire && (
                      <small>{t('jeux.salaryLine', { salaire: option.salaire })}</small>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {picked != null && (
            <div className={`game-feedback ${isCorrect ? 'good' : 'bad'}`} role="status">
              <span className="game-feedback-icon" aria-hidden="true">
                {isCorrect ? <Check size={16} /> : <X size={16} />}
              </span>
              <div>
                <strong>{isCorrect ? t('jeux.correct') : t('jeux.wrong')}</strong>
                <p>{question.explain}</p>
              </div>
            </div>
          )}

          {picked != null && (
            <div className="game-actions">
              {question.job && onToggleMetier && (
                <button
                  type="button"
                  className={`btn btn-small ${(game.metiers || []).includes(question.job.id) ? 'btn-saved' : 'btn-ghost'}`}
                  onClick={() => onToggleMetier(question.job.id)}
                >
                  {(game.metiers || []).includes(question.job.id)
                    ? t('jeux.liked')
                    : t('jeux.addFav', { nom: question.job.nom.split(' ')[0] })}
                </button>
              )}
              <button type="button" className="btn btn-primary" onClick={next}>
                {index + 1 >= round.length ? t('jeux.seeScore') : t('jeux.next')}
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      )}

      {finished && (
        <div className="game-stage game-end">
          <span className="game-end-emoji" aria-hidden="true">
            {score >= 4 ? '🏆' : score >= 2 ? '🎉' : '🌱'}
          </span>
          <h3>{t('jeux.end.title', { score, total: round.length })}</h3>
          <p>{score >= 4 ? t('jeux.end.good') : t('jeux.end.other')}</p>
          <p className="game-reward">
            {earned ? t('jeux.end.reward', { xp: XP.jeu }) : t('jeux.end.noReward')}
          </p>
          <div className="game-actions center">
            <button type="button" className="btn btn-primary" onClick={() => restart(active)}>
              <RefreshCw size={16} />
              {t('jeux.end.replay')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
