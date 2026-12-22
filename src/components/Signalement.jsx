import { useState } from 'react';
import { useT } from '../lib/i18n.jsx';

// Forminit (https://forminit.com) reçoit le message et prévient l'auteur par e-mail.
// Formulaire en mode public : aucun compte n'est demandé à l'utilisateur.
// Mission Demain utilise le même formulaire que Piou (vampIgor/piou-vision) ;
// le champ « détail » indique que le message vient de Mission Demain et de quelle page.
const FORM_ID = 'bh1z7p5v6mi';
const FORM_ENDPOINT = `https://forminit.com/f/${FORM_ID}`;
// Forminit accepte 25 Mo au total par envoi : on garde une marge pour le texte.
const MAX_PHOTO_BYTES = 20 * 1024 * 1024;

export default function Signalement({ source, onBack, backLabel, onOpenPage }) {
  const t = useT();
  const [sent, setSent] = useState(false);
  const [kind, setKind] = useState('probleme');
  const [photoTooBig, setPhotoTooBig] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const detail = `Mission Demain — ${source || t('legal.report.unknownPage')}`;

  if (sent) {
    return (
      <>
        <div className="report-done" role="status">
          <h3>{t('legal.report.doneTitle')}</h3>
          <p>{t('legal.report.doneBody')}</p>
        </div>
        <div className="legal-links">
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setSent(false);
              setSendFailed(false);
            }}
          >
            {t('legal.report.sendAnother')}
          </button>
          {onOpenPage && (
            <button type="button" className="text-link" onClick={() => onOpenPage('credits')}>
              {t('legal.report.credits')}
            </button>
          )}
          {onBack && (
            <button type="button" className="text-link" onClick={onBack}>
              {backLabel || t('legal.back')}
            </button>
          )}
        </div>
      </>
    );
  }

  const onPhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (file && file.size > MAX_PHOTO_BYTES) {
      setPhotoTooBig(true);
      event.target.value = '';
    } else {
      setPhotoTooBig(false);
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    // Piège à robots : un humain ne remplit jamais ce champ.
    const honey = form.elements.namedItem('_honey');
    if (honey && honey.value) {
      setSent(true);
      return;
    }

    const data = new FormData(form);
    // Forminit range les champs par type : fi-{type}-{nom}.
    data.set('fi-select-type', kind === 'evolution' ? 'Évolution' : 'Problème');

    setSending(true);
    setSendFailed(false);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }
      if (!response.ok || !payload?.success) {
        throw new Error(payload?.error?.message || `HTTP ${response.status}`);
      }
      setSent(true);
    } catch {
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      className="report-form"
      action={FORM_ENDPOINT}
      method="POST"
      encType="multipart/form-data"
      onSubmit={onSubmit}
    >
      <input
        type="text"
        name="_honey"
        className="report-honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <input
        type="hidden"
        name="fi-text-navigateur"
        value={typeof navigator !== 'undefined' ? navigator.userAgent : ''}
      />
      <input type="hidden" name="fi-text-detail" value={detail} />

      <div className="report-field">
        <label htmlFor="report-kind">{t('legal.report.kindLabel')}</label>
        <select
          id="report-kind"
          name="fi-select-type"
          value={kind === 'evolution' ? 'Évolution' : 'Problème'}
          onChange={(event) =>
            setKind(event.target.value === 'Évolution' ? 'evolution' : 'probleme')
          }
        >
          <option value="Problème">{t('legal.report.optionProblem')}</option>
          <option value="Évolution">{t('legal.report.optionIdea')}</option>
        </select>
      </div>

      <div className="report-field">
        <label htmlFor="report-message">
          {kind === 'evolution' ? t('legal.report.ideaLabel') : t('legal.report.problemLabel')}
        </label>
        <p className="report-help">
          {kind === 'evolution' ? t('legal.report.ideaHelp') : t('legal.report.problemHelp')}
        </p>
        <textarea
          id="report-message"
          name="fi-text-message"
          rows={6}
          required
          placeholder={
            kind === 'evolution'
              ? t('legal.report.ideaPlaceholder')
              : t('legal.report.problemPlaceholder')
          }
        />
      </div>

      <div className="report-field">
        <label htmlFor="report-photo">{t('legal.report.photoLabel')}</label>
        <p className="report-help">{t('legal.report.photoHelp')}</p>
        <input
          id="report-photo"
          name="fi-file-photo"
          type="file"
          accept="image/*"
          onChange={onPhotoChange}
        />
        {photoTooBig ? (
          <p className="report-error" role="alert">
            {t('legal.report.photoTooBig')}
          </p>
        ) : null}
      </div>

      <p className="report-help">{t('legal.report.privacyNote')}</p>

      {sendFailed ? (
        <p className="report-error" role="alert">
          {t('legal.report.sendError')}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary report-submit" disabled={sending}>
        {sending ? t('legal.report.sending') : t('legal.report.submit')}
      </button>
    </form>
  );
}
