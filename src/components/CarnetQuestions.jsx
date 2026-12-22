import { useState } from 'react';
import { MessageCircleQuestion, Plus, Trash2 } from 'lucide-react';
import { MAX_QUESTIONS, MAX_QUESTION_LENGTH } from '../lib/profiles.js';
import { useT } from '../lib/i18n.jsx';

export default function CarnetQuestions({ questions, onAdd, onRemove }) {
  const t = useT();
  const [draft, setDraft] = useState('');
  const full = questions.length >= MAX_QUESTIONS;
  const cleanDraft = draft.replace(/\s+/g, ' ').trim();

  const submit = (event) => {
    event.preventDefault();
    if (!cleanDraft || full) return;
    onAdd(cleanDraft);
    setDraft('');
  };

  return (
    <section className="section section-tight results-questions">
      <div className="container">
        <div className="section-head left">
          <span className="eyebrow">
            <MessageCircleQuestion size={14} /> {t('lycees.carnet.eyebrow')}
          </span>
          <h2>{t('lycees.carnet.title')}</h2>
          <p>{t('lycees.carnet.intro')}</p>
        </div>

        <div className="questions-card">
          {full ? (
            <p className="questions-full">{t('lycees.carnet.full', { max: MAX_QUESTIONS })}</p>
          ) : (
            <form className="question-form" onSubmit={submit}>
              <label className="field field-grow">
                <span className="field-label">{t('lycees.carnet.label')}</span>
                <div className="input-wrap">
                  <MessageCircleQuestion size={17} />
                  <input
                    type="text"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    maxLength={MAX_QUESTION_LENGTH}
                    placeholder={t('lycees.carnet.placeholder')}
                    autoComplete="off"
                  />
                </div>
              </label>
              <button type="submit" className="btn btn-primary" disabled={!cleanDraft}>
                <Plus size={16} /> {t('lycees.carnet.add')}
              </button>
            </form>
          )}

          <p className="questions-count">
            {t('lycees.carnet.count', { count: questions.length, max: MAX_QUESTIONS })}
            {!full && draft.length > 150 && (
              <span className="questions-chars">
                {' '}
                {t('lycees.carnet.chars', { count: draft.length, max: MAX_QUESTION_LENGTH })}
              </span>
            )}
          </p>

          {questions.length === 0 ? (
            <p className="questions-empty">{t('lycees.carnet.empty')}</p>
          ) : (
            <ol className="question-list">
              {questions.map((question, index) => (
                <li key={`${index}-${question}`}>
                  <span className="question-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <p>{question}</p>
                  <button
                    type="button"
                    className="fav-remove"
                    onClick={() => onRemove(index)}
                    aria-label={t('lycees.carnet.removeAria', { question })}
                    title={t('lycees.carnet.removeTitle')}
                  >
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
