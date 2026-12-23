import { useEffect, useRef } from 'react';
import { Banknote, BriefcaseBusiness, ExternalLink, Heart, Quote, Route, X } from 'lucide-react';
import { metierById, metierLinks } from '../data/metiers.js';
import { MEDIAS_METIERS, metierPhotoUrl } from '../data/metiers-medias.js';
import { XP } from '../lib/game.js';
import { useI18n } from '../lib/i18n.jsx';
import { localiserMetier } from '../lib/localiser.js';

export default function FicheMetier({ job, match, liked, onToggle, onClose }) {
  const { t, lang } = useI18n();
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!job) return null;
  const source = metierById(job.id) || job;
  const fiche = localiserMetier(job, t);
  const links = metierLinks(source);
  const media = MEDIAS_METIERS[job.id];
  const temoignage = job.temoignage;
  const salaire =
    typeof fiche.salaireMin === 'number'
      ? t('metiers.list.salary', { salaire: fiche.salaire })
      : t('metiers.fiche.salaryVariable');

  return (
    <div className="fiche-overlay" onClick={onClose}>
      <div
        className="fiche-modal"
        role="dialog"
        aria-modal="true"
        aria-label={t('metiers.fiche.dialogAria', { nom: fiche.nom })}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="fiche-close"
          ref={closeRef}
          onClick={onClose}
          aria-label={t('metiers.fiche.closeAria')}
        >
          <X size={18} />
        </button>

        <div className="fiche-head">
          <span className="fiche-emoji" aria-hidden="true">
            {job.emoji}
          </span>
          <div>
            <span className="pack-label">{t('metiers.fiche.label')}</span>
            <h2>{fiche.nom}</h2>
            {typeof match === 'number' && (
              <span className="match-badge soft">{t('metiers.fiche.compat', { match })}</span>
            )}
          </div>
        </div>

        <p className="fiche-pitch">{fiche.pitch}</p>

        {media && (
          <figure className="fiche-photo">
            <img
              src={metierPhotoUrl(job.id)}
              alt={t(`donnees.photos.${job.id}`)}
              width="640"
              height="360"
              loading="lazy"
            />
            <figcaption>
              {t('metiers.fiche.photo')} {media.auteur} · {media.licence} ·{' '}
              <a href={media.source} target="_blank" rel="noreferrer">
                Wikimedia Commons
              </a>
            </figcaption>
          </figure>
        )}

        <div className="fiche-grid">
          <div className="fiche-block">
            <h3>
              <BriefcaseBusiness size={15} /> {t('metiers.fiche.daily')}
            </h3>
            <p>{fiche.quotidien}</p>
          </div>
          <div className="fiche-block">
            <h3>
              <Route size={15} /> {t('metiers.fiche.after')}
            </h3>
            <p>{fiche.apres}</p>
          </div>
          <div className="fiche-block">
            <h3>
              <Banknote size={15} /> {t('metiers.fiche.salaryTitle')}
            </h3>
            <p>
              <strong>{salaire}</strong>
            </p>
            <small>{t('metiers.fiche.salaryNote')}</small>
          </div>
        </div>

        {temoignage && (
          <div className="fiche-block fiche-temoignage">
            <h3>
              <Quote size={15} /> {t('metiers.fiche.testimonial')}
            </h3>
            <blockquote>
              <p>«&nbsp;{temoignage.texte}&nbsp;»</p>
              <footer>{temoignage.auteur}</footer>
            </blockquote>
            <small>
              {t('metiers.fiche.testimonialNote')}
              {lang !== 'fr' && <> {t('metiers.fiche.testimonialLang')}</>}
            </small>
          </div>
        )}

        <div className="fiche-links">
          {links.map((link) => (
            <a key={link.url} className="text-link" href={link.url} target="_blank" rel="noreferrer">
              {t(link.labelKey)}
              <ExternalLink size={14} />
            </a>
          ))}
        </div>

        {lang !== 'fr' && links.length > 0 && (
          <p className="fiche-links-note">{t('metiers.fiche.linksNote')}</p>
        )}

        <div className="fiche-actions">
          <button
            type="button"
            className={`btn ${liked ? 'btn-saved' : 'btn-primary'}`}
            onClick={() => onToggle(job.id)}
            aria-pressed={liked}
          >
            <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
            {liked ? t('metiers.fiche.liked') : t('metiers.fiche.addFav', { xp: XP.metier })}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            {t('metiers.fiche.close')}
          </button>
        </div>
      </div>
    </div>
  );
}
