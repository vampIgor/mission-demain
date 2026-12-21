import { useEffect, useRef } from 'react';
import { Banknote, BriefcaseBusiness, ExternalLink, Heart, Quote, Route, X } from 'lucide-react';
import { metierLinks } from '../data/metiers.js';
import { MEDIAS_METIERS, metierPhotoUrl } from '../data/metiers-medias.js';
import { XP } from '../lib/game.js';

export default function FicheMetier({ job, match, liked, onToggle, onClose }) {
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
  const links = metierLinks(job);
  const media = MEDIAS_METIERS[job.id];
  const temoignage = job.temoignage;
  const salaire =
    typeof job.salaireMin === 'number' ? `${job.salaire} brut / mois` : 'Variable selon l’entreprise';

  return (
    <div className="fiche-overlay" onClick={onClose}>
      <div
        className="fiche-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Fiche métier : ${job.nom}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="fiche-close" ref={closeRef} onClick={onClose} aria-label="Fermer la fiche">
          <X size={18} />
        </button>

        <div className="fiche-head">
          <span className="fiche-emoji" aria-hidden="true">
            {job.emoji}
          </span>
          <div>
            <span className="pack-label">Fiche métier</span>
            <h2>{job.nom}</h2>
            {typeof match === 'number' && <span className="match-badge soft">{match}% de compatibilité</span>}
          </div>
        </div>

        <p className="fiche-pitch">{job.pitch}</p>

        {media && (
          <figure className="fiche-photo">
            <img
              src={metierPhotoUrl(job.id)}
              alt={media.alt}
              width="640"
              height="360"
              loading="lazy"
            />
            <figcaption>
              Photo : {media.auteur} · {media.licence} ·{' '}
              <a href={media.source} target="_blank" rel="noreferrer">
                Wikimedia Commons
              </a>
            </figcaption>
          </figure>
        )}

        <div className="fiche-grid">
          <div className="fiche-block">
            <h3>
              <BriefcaseBusiness size={15} /> Ce que tu fais au quotidien
            </h3>
            <p>{job.quotidien}</p>
          </div>
          <div className="fiche-block">
            <h3>
              <Route size={15} /> Après la 3ème
            </h3>
            <p>{job.apres}</p>
          </div>
          <div className="fiche-block">
            <h3>
              <Banknote size={15} /> Salaire de départ
            </h3>
            <p>
              <strong>{salaire}</strong>
            </p>
            <small>Ordre de grandeur : ça dépend de la région, de l’entreprise et de l’expérience.</small>
          </div>
        </div>

        {temoignage && (
          <div className="fiche-block fiche-temoignage">
            <h3>
              <Quote size={15} /> Témoignage
            </h3>
            <blockquote>
              <p>«&nbsp;{temoignage.texte}&nbsp;»</p>
              <footer>{temoignage.auteur}</footer>
            </blockquote>
            <small>Exemple réaliste rédigé pour le site.</small>
          </div>
        )}

        <div className="fiche-links">
          {links.map((link) => (
            <a key={link.url} className="text-link" href={link.url} target="_blank" rel="noreferrer">
              {link.label}
              <ExternalLink size={14} />
            </a>
          ))}
        </div>

        <div className="fiche-actions">
          <button
            type="button"
            className={`btn ${liked ? 'btn-saved' : 'btn-primary'}`}
            onClick={() => onToggle(job.id)}
            aria-pressed={liked}
          >
            <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
            {liked ? 'Dans mes favoris' : `Ajouter à mes favoris +${XP.metier} XP`}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
