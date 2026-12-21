import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, SkipForward, Sparkles } from 'lucide-react';
import { ANSWER_LABELS, QUESTIONS, SUBJECTS, VOIE_PREFS } from '../data/quiz.js';

export default function Quiz({ answers, setAnswers, onExit, onFinish }) {
  const [step, setStep] = useState(0);
  const total = QUESTIONS.length + 2;

  const goBack = () => {
    if (step === 0) onExit();
    else setStep(step - 1);
  };

  const setQ = (id, value) => {
    setAnswers({ ...answers, q: { ...answers.q, [id]: value } });
  };

  const toggleSubject = (id) => {
    const current = answers.subjects || [];
    const subjects = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    setAnswers({ ...answers, subjects });
  };

  const progress = Math.round((step / total) * 100);

  let content = null;

  if (step < QUESTIONS.length) {
    const question = QUESTIONS[step];
    const selected = answers.q?.[question.id];
    content = (
      <div className="quiz-step" key={question.id}>
        <p className="quiz-step-label">
          Étape {step + 1} <span>sur {total}</span>
        </p>
        <h2 className="quiz-question">
          <span className="quiz-emoji">{question.emoji}</span>
          {question.text}
        </h2>
        <p className="quiz-help">Ça te plaît de faire ça ? Réponds au feeling.</p>
        <div className="answer-list" role="group" aria-label="Choisis une réponse">
          {ANSWER_LABELS.map((answer, index) => (
            <button
              key={answer.value}
              type="button"
              className={`answer-option ${selected === answer.value ? 'selected' : ''}`}
              onClick={() => {
                setQ(question.id, answer.value);
                setStep(step + 1);
              }}
            >
              <span className="answer-scale">
                <i style={{ width: `${25 + index * 18.75}%` }} />
              </span>
              <span className="answer-text">
                <strong>{answer.label}</strong>
                <small>{answer.hint}</small>
              </span>
              <ArrowRight size={17} className="answer-arrow" />
            </button>
          ))}
        </div>
      </div>
    );
  } else if (step === QUESTIONS.length) {
    const selected = answers.subjects || [];
    // Passer l’étape des matières : `null` veut dire « pas de réponse ».
    // Les filières sont alors calculées sans bonus matières.
    const skipSubjects = () => {
      setAnswers({ ...answers, subjects: selected.length > 0 ? selected : null });
      setStep(step + 1);
    };
    content = (
      <div className="quiz-step" key="subjects">
        <p className="quiz-step-label">
          Tes matières <span>étape {step + 1} sur {total}</span>
        </p>
        <h2 className="quiz-question">
          <span className="quiz-emoji">📚</span>
          Quelles matières tu aimes bien ?
        </h2>
        <p className="quiz-help">
          Choisis-en une ou plusieurs. Pense aux matières où tu te sens à l’aise, même si tu n’as
          pas toujours les meilleures notes. Tu peux aussi passer cette étape si tu ne sais pas
          quoi cocher.
        </p>
        <div className="subject-grid">
          {SUBJECTS.map((subject) => {
            const active = selected.includes(subject.id);
            return (
              <button
                key={subject.id}
                type="button"
                className={`subject-chip ${active ? 'active' : ''}`}
                onClick={() => toggleSubject(subject.id)}
                aria-pressed={active}
              >
                <span>{subject.emoji}</span>
                {subject.label}
                {active && <Check size={15} />}
              </button>
            );
          })}
        </div>
        <div className="quiz-footer">
          <span className="quiz-count">
            {selected.length === 0
              ? 'Aucune matière choisie'
              : `${selected.length} matière${selected.length > 1 ? 's' : ''} choisie${selected.length > 1 ? 's' : ''}`}
          </span>
          <div className="quiz-footer-actions">
            <button type="button" className="btn btn-ghost" onClick={skipSubjects}>
              Passer
              <SkipForward size={16} />
            </button>
            <button
              className="btn btn-primary"
              disabled={selected.length === 0}
              onClick={() => setStep(step + 1)}
            >
              Continuer
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    );
  } else {
    const pref = answers.voiePref;
    content = (
      <div className="quiz-step" key="voie">
        <p className="quiz-step-label">
          Ton idée <span>étape {step + 1} sur {total}</span>
        </p>
        <h2 className="quiz-question">
          <span className="quiz-emoji">🧭</span>
          Et après la 3ème, tu te vois plutôt…
        </h2>
        <p className="quiz-help">
          Il n’y a pas de mauvaise réponse. C’est juste pour affiner tes pistes.
        </p>
        <div className="pref-list">
          {VOIE_PREFS.map((option) => {
            const active = pref === option.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`pref-option ${active ? 'selected' : ''}`}
                onClick={() => setAnswers({ ...answers, voiePref: option.id })}
                aria-pressed={active}
              >
                <span className="pref-emoji">{option.emoji}</span>
                <span className="pref-text">
                  <strong>{option.label}</strong>
                  <small>{option.desc}</small>
                </span>
                <span className={`radio-dot ${active ? 'active' : ''}`} />
              </button>
            );
          })}
        </div>
        <div className="quiz-footer">
          <span className="quiz-count">Tu pourras changer d’avis !</span>
          <button className="btn btn-primary" disabled={!pref} onClick={onFinish}>
            <Sparkles size={17} />
            Voir mon profil
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="quiz-section">
      <div className="container quiz-container">
        <div className="quiz-header">
          <span className="eyebrow">Mieux me connaître</span>
          <h1>Fais le point sur toi.</h1>
          <p>12 questions + 2 étapes. Réponds spontanément, tu peux revenir en arrière à tout moment.</p>
          <span className="quiz-reward">
            <Sparkles size={14} /> +100 XP quand tu as fini
          </span>
        </div>

        <div className="quiz-progress">
          <button className="icon-btn" onClick={goBack} aria-label="Revenir à l’étape précédente">
            <ArrowLeft size={18} />
          </button>
          <div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <i style={{ width: `${Math.max(progress, 4)}%` }} />
          </div>
          <span className="progress-text">{Math.min(step + 1, total)}/{total}</span>
        </div>

        <div className="quiz-card">{content}</div>
      </div>
    </section>
  );
}
