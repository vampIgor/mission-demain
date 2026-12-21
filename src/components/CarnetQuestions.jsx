import { useState } from 'react';
import { MessageCircleQuestion, Plus, Trash2 } from 'lucide-react';
import { MAX_QUESTIONS, MAX_QUESTION_LENGTH } from '../lib/profiles.js';

export default function CarnetQuestions({ questions, onAdd, onRemove }) {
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
            <MessageCircleQuestion size={14} /> Mes questions
          </span>
          <h2>Les questions à poser</h2>
          <p>
            Note ici ce que tu veux demander à ton professeur principal, au psy-EN ou au CIO. Tu
            les retrouveras ici et sur ta feuille imprimée.
          </p>
        </div>

        <div className="questions-card">
          {full ? (
            <p className="questions-full">
              Tu as atteint {MAX_QUESTIONS} questions. Supprime-en une pour en ajouter une autre.
            </p>
          ) : (
            <form className="question-form" onSubmit={submit}>
              <label className="field field-grow">
                <span className="field-label">Ta question</span>
                <div className="input-wrap">
                  <MessageCircleQuestion size={17} />
                  <input
                    type="text"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    maxLength={MAX_QUESTION_LENGTH}
                    placeholder="Ex : quelles spécialités choisir pour devenir mécanicien ?"
                    autoComplete="off"
                  />
                </div>
              </label>
              <button type="submit" className="btn btn-primary" disabled={!cleanDraft}>
                <Plus size={16} /> Ajouter
              </button>
            </form>
          )}

          <p className="questions-count">
            {questions.length} question{questions.length > 1 ? 's' : ''} sur {MAX_QUESTIONS}
            {!full && draft.length > 150 && (
              <span className="questions-chars">
                {' '}
                · {draft.length} / {MAX_QUESTION_LENGTH} caractères
              </span>
            )}
          </p>

          {questions.length === 0 ? (
            <p className="questions-empty">
              Aucune question pour l’instant. Écris-en une ci-dessus : elle restera dans ton profil,
              même si tu fermes le site.
            </p>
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
                    aria-label={`Supprimer la question : ${question}`}
                    title="Supprimer la question"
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
