import { useMemo, useState } from 'react';
import { ArrowRight, Check, Gamepad2, RefreshCw, X } from 'lucide-react';
import { METIERS } from '../data/metiers.js';
import { XP } from '../lib/game.js';

const ROUND_SIZE = 5;

const GAMES = [
  { id: 'devine', label: 'Devine le métier', emoji: '🕵️' },
  { id: 'vraifaux', label: 'Vrai ou faux', emoji: '⚖️' },
  { id: 'duel', label: 'Duel de salaires', emoji: '💰' },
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

function buildDevine() {
  const jobs = sample(METIERS, ROUND_SIZE);
  return jobs.map((job) => {
    const wrong = sample(
      METIERS.filter((item) => item.id !== job.id && item.pitch !== job.pitch),
      3
    );
    return {
      type: 'devine',
      job,
      prompt: 'Quel métier correspond à cette description ?',
      clue: job.pitch,
      options: shuffle([job, ...wrong]).map((item) => ({ id: item.id, label: item.nom })),
      answer: job.id,
      explain: `${job.emoji} ${job.nom} : ${job.pitch}`,
    };
  });
}

function buildVraiFaux() {
  const withSalary = METIERS.filter((job) => typeof job.salaireMin === 'number');
  const questions = [];
  const used = new Set();

  while (questions.length < ROUND_SIZE) {
    const job = sample(
      METIERS.filter((item) => !used.has(item.id)),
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
          prompt: `Un·e ${lowerFirst(job.nom)} gagne en général environ ${job.salaire} brut par mois au début.`,
          answer: true,
          explain: `Vrai. C’est un ordre de grandeur pour ce métier (${job.salaire} brut / mois au départ).`,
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
          prompt: `Un·e ${lowerFirst(job.nom)} gagne en général environ ${other.salaire} brut par mois au début.`,
          answer: false,
          explain: `Faux. Au début, c’est plutôt ${job.salaire} brut / mois. ${other.salaire} correspond à un autre métier.`,
        });
      }
    } else if (isTrue) {
      questions.push({
        type: 'vf',
        prompt: `Après la 3ème, pour devenir ${lowerFirst(job.nom)}, on peut passer par : ${job.apres}`,
        answer: true,
        explain: `Vrai. Voie conseillée : ${job.apres}`,
      });
    } else {
      const other = sample(
        METIERS.filter((item) => item.id !== job.id && item.apres !== job.apres),
        1
      )[0];
      if (!other) continue;
      questions.push({
        type: 'vf',
        prompt: `Après la 3ème, pour devenir ${lowerFirst(job.nom)}, on peut passer par : ${other.apres}`,
        answer: false,
        explain: `Faux. Cette formation prépare plutôt à un autre métier : ${other.nom}. Pour ${job.nom} : ${job.apres}`,
      });
    }
  }
  return questions;
}

function buildDuel() {
  const withSalary = METIERS.filter((job) => typeof job.salaireMin === 'number');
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
      prompt: 'Quel métier gagne le plus au démarrage ?',
      options: shuffle(pair).map((job) => ({
        id: job.id,
        label: job.nom,
        emoji: job.emoji,
      })),
      answer: winner.id,
      explain: `${winner.emoji} ${winner.nom} : ${winner.salaire} brut / mois, contre ${loser.salaire} pour ${loser.nom}.`,
    });
  }
  return questions;
}

function buildRound(gameId) {
  if (gameId === 'vraifaux') return buildVraiFaux();
  if (gameId === 'duel') return buildDuel();
  return buildDevine();
}

export default function JeuxMetiers({ game, onPlayed, onToggleMetier }) {
  const [active, setActive] = useState('devine');
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [earned, setEarned] = useState(false);

  const round = useMemo(() => buildRound(active), [active, seed]);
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
            <Gamepad2 size={14} /> Les jeux des métiers
          </span>
          <h2>Découvre des métiers en jouant</h2>
          <p>
            Trois jeux courts, cinq questions chacun. Tu peux rejouer autant que tu veux : les
            questions changent à chaque partie.
          </p>
        </div>
      </div>

      <div className="games-tabs" role="tablist" aria-label="Choisir un jeu">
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
            {item.label}
            {(game.jeux || []).includes(item.id) && <Check size={14} />}
          </button>
        ))}
      </div>

      {!question && !finished && (
        <p className="game-feedback">Impossible de préparer une partie. Réessaie dans un instant.</p>
      )}

      {question && !finished && (
        <div className="game-stage">
          <div className="game-progress-row">
            <span>
              Question {index + 1} / {round.length}
            </span>
            <span>
              Score : {score}
            </span>
          </div>
          <div className="game-track">
            <i style={{ width: `${Math.round((index / round.length) * 100)}%` }} />
          </div>

          {question.type === 'devine' && <p className="game-clue">« {question.clue} »</p>}
          <h3 className="game-question">{question.prompt}</h3>

          {question.type === 'vf' ? (
            <div className="game-options two">
              {[
                { value: true, label: 'Vrai' },
                { value: false, label: 'Faux' },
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
                    {option.salaire && <small>{option.salaire} brut / mois</small>}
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
                <strong>{isCorrect ? 'Bravo, c’est juste !' : 'Pas tout à fait…'}</strong>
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
                    ? 'Dans mes favoris'
                    : `Ajouter ${question.job.nom.split(' ')[0]} à mes favoris`}
                </button>
              )}
              <button type="button" className="btn btn-primary" onClick={next}>
                {index + 1 >= round.length ? 'Voir mon score' : 'Question suivante'}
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
          <h3>
            {score} / {round.length} bonnes réponses
          </h3>
          <p>
            {score >= 4
              ? 'Tu connais bien les métiers ! Essaie un autre jeu pour en découvrir d’autres.'
              : 'Chaque partie t’apprend quelque chose. Relance ou essaie un autre jeu.'}
          </p>
          <p className="game-reward">
            {earned
              ? `+${XP.jeu} XP pour ce premier jeu terminé !`
              : 'Partie terminée. Tu peux rejouer sans limite.'}
          </p>
          <div className="game-actions center">
            <button type="button" className="btn btn-primary" onClick={() => restart(active)}>
              <RefreshCw size={16} />
              Rejouer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
