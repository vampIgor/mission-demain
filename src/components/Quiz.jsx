import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, SkipForward, Sparkles } from 'lucide-react';
import { ANSWER_LABELS, QUESTIONS, SUBJECTS, VOIE_PREFS } from '../data/quiz.js';
import { useT } from '../lib/i18n.jsx';

export default function Quiz({ answers, setAnswers, onExit, onFinish }) {
  const t = useT();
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
          {t('quiz.step.label', { step: step + 1 })} <span>{t('quiz.step.of', { total })}</span>
        </p>
        <h2 className="quiz-question">
          <span className="quiz-emoji">{question.emoji}</span>
          {t(`donnees.quiz.questions.${question.id}`)}
        </h2>
        <p className="quiz-help">{t('quiz.help')}</p>
        <div className="answer-list" role="group" aria-label={t('quiz.answerGroup')}>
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
                <strong>{t(`donnees.quiz.answers.a${answer.value}.label`)}</strong>
                <small>{t(`donnees.quiz.answers.a${answer.value}.hint`)}</small>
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
          {t('quiz.subjects.stepLabel')}{' '}
          <span>{t('quiz.subjects.stepOf', { step: step + 1, total })}</span>
        </p>
        <h2 className="quiz-question">
          <span className="quiz-emoji">📚</span>
          {t('quiz.subjects.title')}
        </h2>
        <p className="quiz-help">{t('quiz.subjects.help')}</p>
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
                {t(`donnees.quiz.subjects.${subject.id}`)}
                {active && <Check size={15} />}
              </button>
            );
          })}
        </div>
        <div className="quiz-footer">
          <span className="quiz-count">
            {selected.length === 0
              ? t('quiz.subjects.none')
              : t('quiz.subjects.count', { count: selected.length })}
          </span>
          <div className="quiz-footer-actions">
            <button type="button" className="btn btn-ghost" onClick={skipSubjects}>
              {t('quiz.subjects.skip')}
              <SkipForward size={16} />
            </button>
            <button
              className="btn btn-primary"
              disabled={selected.length === 0}
              onClick={() => setStep(step + 1)}
            >
              {t('quiz.subjects.continue')}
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
          {t('quiz.voie.stepLabel')}{' '}
          <span>{t('quiz.voie.stepOf', { step: step + 1, total })}</span>
        </p>
        <h2 className="quiz-question">
          <span className="quiz-emoji">🧭</span>
          {t('quiz.voie.title')}
        </h2>
        <p className="quiz-help">{t('quiz.voie.help')}</p>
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
                  <strong>{t(`donnees.quiz.voiePrefs.${option.id}.label`)}</strong>
                  <small>{t(`donnees.quiz.voiePrefs.${option.id}.desc`)}</small>
                </span>
                <span className={`radio-dot ${active ? 'active' : ''}`} />
              </button>
            );
          })}
        </div>
        <div className="quiz-footer">
          <span className="quiz-count">{t('quiz.voie.note')}</span>
          <button className="btn btn-primary" disabled={!pref} onClick={onFinish}>
            <Sparkles size={17} />
            {t('quiz.voie.submit')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="quiz-section">
      <div className="container quiz-container">
        <div className="quiz-header">
          <span className="eyebrow">{t('quiz.eyebrow')}</span>
          <h1>{t('quiz.title')}</h1>
          <p>{t('quiz.lead')}</p>
          <span className="quiz-reward">
            <Sparkles size={14} /> {t('quiz.reward')}
          </span>
        </div>

        <div className="quiz-progress">
          <button className="icon-btn" onClick={goBack} aria-label={t('quiz.backAria')}>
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
