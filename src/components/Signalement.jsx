import { useState } from 'react';

// Forminit (https://forminit.com) reçoit le message et prévient l'auteur par e-mail.
// Formulaire en mode public : aucun compte n'est demandé à l'utilisateur.
// Mission Demain utilise le même formulaire que Piou (vampIgor/piou-vision) ;
// le champ « détail » indique que le message vient de Mission Demain et de quelle page.
const FORM_ID = 'bh1z7p5v6mi';
const FORM_ENDPOINT = `https://forminit.com/f/${FORM_ID}`;
// Forminit accepte 25 Mo au total par envoi : on garde une marge pour le texte.
const MAX_PHOTO_BYTES = 20 * 1024 * 1024;

export default function Signalement({ source, onBack, backLabel = 'Retour', onOpenPage }) {
  const [sent, setSent] = useState(false);
  const [kind, setKind] = useState('probleme');
  const [photoError, setPhotoError] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const detail = `Mission Demain — ${source || 'page inconnue'}`;

  if (sent) {
    return (
      <>
        <div className="report-done" role="status">
          <h3>Merci pour ton message</h3>
          <p>Ton message est parti. Il sera lu dès que possible.</p>
        </div>
        <div className="legal-links">
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setSent(false);
              setSendError('');
            }}
          >
            Envoyer un autre message
          </button>
          {onOpenPage && (
            <button type="button" className="text-link" onClick={() => onOpenPage('credits')}>
              Crédits
            </button>
          )}
          {onBack && (
            <button type="button" className="text-link" onClick={onBack}>
              {backLabel}
            </button>
          )}
        </div>
      </>
    );
  }

  const onPhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (file && file.size > MAX_PHOTO_BYTES) {
      setPhotoError('Cette photo est trop lourde (20 Mo maximum). Choisis une image plus légère.');
      event.target.value = '';
    } else {
      setPhotoError('');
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
    setSendError('');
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
      setSendError(
        'Ton message n’a pas pu être envoyé. Vérifie ta connexion Internet, puis réessaie dans un instant.'
      );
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
        <label htmlFor="report-kind">Type de message</label>
        <select
          id="report-kind"
          name="fi-select-type"
          value={kind === 'evolution' ? 'Évolution' : 'Problème'}
          onChange={(event) =>
            setKind(event.target.value === 'Évolution' ? 'evolution' : 'probleme')
          }
        >
          <option value="Problème">Un problème</option>
          <option value="Évolution">Une idée d’évolution</option>
        </select>
      </div>

      <div className="report-field">
        <label htmlFor="report-message">
          {kind === 'evolution' ? 'Ton idée' : 'Le problème'}
        </label>
        <p className="report-help">
          {kind === 'evolution'
            ? 'Que voudrais-tu ajouter ou changer sur Mission Demain ? Et pourquoi ce serait utile ?'
            : 'Qu’est-ce qui s’est passé ? Ce que tu attendais, ce que tu as vu à la place.'}
        </p>
        <textarea
          id="report-message"
          name="fi-text-message"
          rows={6}
          required
          placeholder={
            kind === 'evolution'
              ? 'ex. je voudrais garder plusieurs recherches de lycées.'
              : 'ex. après avoir cherché un lycée, la page a affiché une erreur.'
          }
        />
      </div>

      <div className="report-field">
        <label htmlFor="report-photo">Photo (facultatif)</label>
        <p className="report-help">
          Une capture d’écran aide à comprendre (20 Mo maximum).
        </p>
        <input
          id="report-photo"
          name="fi-file-photo"
          type="file"
          accept="image/*"
          onChange={onPhotoChange}
        />
        {photoError ? (
          <p className="report-error" role="alert">
            {photoError}
          </p>
        ) : null}
      </div>

      <p className="report-help">
        Ton navigateur et la page sont indiqués automatiquement. N’écris pas d’information
        personnelle (ni ton nom, ni ton adresse, ni le nom de ton lycée)&nbsp;: ton message et la
        photo éventuelle passent par Forminit, un service externe qui les envoie par e-mail à
        l’auteur du site.
      </p>

      {sendError ? (
        <p className="report-error" role="alert">
          {sendError}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary report-submit" disabled={sending}>
        {sending ? 'Envoi en cours…' : 'Envoyer le message'}
      </button>
    </form>
  );
}
