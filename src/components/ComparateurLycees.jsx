import { useEffect, useRef, useState } from 'react';
import {
  BedDouble,
  Check,
  ExternalLink,
  GitCompare,
  GraduationCap,
  Mail,
  Map as MapIcon,
  MapPin,
  Phone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { lyceeVoies } from '../lib/lycees.js';

const VOIE_SHORT = {
  general: 'Général',
  techno: 'Techno',
  pro: 'Pro',
};

const MAX_COMPARE = 3;

function safeUrl(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}

function formatDistance(km) {
  if (typeof km !== 'number') return 'Distance non précisée';
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace('.', ',')} km`;
}

function formatPhone(phone) {
  return phone.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
}

function ouiNon(value) {
  if (value === 1) return 'Oui';
  if (value === 0) return 'Non';
  return 'Non précisé';
}

function hasCoords(lycee) {
  return typeof lycee.lat === 'number' && typeof lycee.lon === 'number';
}

// Lien Google Maps avec un point par lycée : un itinéraire entre les points
// (départ, étapes, arrivée) affiche tous les lycées sur la même carte.
function mapsUrl(lycees) {
  const points = lycees.filter(hasCoords).map((lycee) => `${lycee.lat},${lycee.lon}`);
  if (points.length === 0) return null;
  if (points.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(points[0])}`;
  }
  const [origin, ...rest] = points;
  const destination = rest[rest.length - 1];
  const waypoints = rest.slice(0, -1);
  const params = new URLSearchParams({ api: '1', origin, destination, travelmode: 'driving' });
  if (waypoints.length) params.set('waypoints', waypoints.join('|'));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function OptionCell({ value, icon: Icon, label }) {
  if (value === 1) {
    return (
      <span className="compare-option yes">
        <Icon size={14} /> {label}
      </span>
    );
  }
  return <span className="compare-muted">{ouiNon(value)}</span>;
}

export default function ComparateurLycees({ lycees, onClose }) {
  const closeRef = useRef(null);
  const [selectedIds, setSelectedIds] = useState(() =>
    lycees.slice(0, MAX_COMPARE).map((lycee) => lycee.id)
  );

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const selected = lycees.filter((lycee) => selectedIds.includes(lycee.id));
  const canPick = lycees.length > MAX_COMPARE;

  const toggle = (id) => {
    setSelectedIds((list) => {
      if (list.includes(id)) {
        // On garde toujours au moins 2 lycées pour que la comparaison reste utile.
        return list.length <= 2 ? list : list.filter((item) => item !== id);
      }
      return list.length >= MAX_COMPARE ? list : [...list, id];
    });
  };

  const maps = mapsUrl(selected);

  return (
    <div className="fiche-overlay" onClick={onClose}>
      <div
        className="fiche-modal compare-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Comparer mes lycées"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="fiche-close" ref={closeRef} onClick={onClose} aria-label="Fermer la comparaison">
          <X size={18} />
        </button>

        <div className="fiche-head compare-head">
          <span className="fiche-emoji" aria-hidden="true">
            <GitCompare size={26} />
          </span>
          <div>
            <span className="pack-label">Mes lycées gardés</span>
            <h2>Comparer mes lycées</h2>
          </div>
        </div>

        <p className="fiche-pitch">
          {canPick
            ? `Choisis 2 ou 3 lycées à mettre côte à côte (${selected.length} sur ${MAX_COMPARE}).`
            : 'Tes lycées gardés, côte à côte, pour voir ce qui change.'}
        </p>

        {canPick && (
          <div className="compare-picker" role="group" aria-label="Lycées à comparer">
            {lycees.map((lycee) => {
              const active = selectedIds.includes(lycee.id);
              const blocked = !active && selectedIds.length >= MAX_COMPARE;
              return (
                <button
                  key={lycee.id}
                  type="button"
                  className={`filter-chip compare-chip ${active ? 'active' : ''}`}
                  onClick={() => toggle(lycee.id)}
                  aria-pressed={active}
                  disabled={blocked}
                  title={blocked ? 'Retire d’abord un lycée de la comparaison' : undefined}
                >
                  {active && <Check size={13} />}
                  {lycee.nom}
                </button>
              );
            })}
          </div>
        )}

        {maps && (
          <div className="compare-toolbar">
            <a className="btn btn-small btn-outline" href={maps} target="_blank" rel="noreferrer">
              <MapIcon size={14} /> Voir sur une carte
            </a>
            <span className="compare-toolbar-note">Ouvre Google Maps avec les points des lycées.</span>
          </div>
        )}

        <p className="compare-hint">Fais défiler le tableau pour voir tous les lycées.</p>

        <div
          className="compare-scroll"
          tabIndex={0}
          role="region"
          aria-label="Tableau de comparaison des lycées"
        >
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col" className="compare-criterion">
                  Critère
                </th>
                {selected.map((lycee) => (
                  <th scope="col" key={lycee.id}>
                    <span className="compare-name">{lycee.nom}</span>
                    <small>
                      {[lycee.cp, lycee.commune].filter(Boolean).join(' ') || lycee.adresse}
                    </small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Statut</th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    {lycee.statut ? (
                      <span className={`tag ${lycee.statut === 'Public' ? 'tag-public' : 'tag-prive'}`}>
                        {lycee.statut}
                      </span>
                    ) : (
                      <span className="compare-muted">Non précisé</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Distance</th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    <span className="tag tag-saved">À {formatDistance(lycee.distance)}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Voies</th>
                {selected.map((lycee) => {
                  const voies = lyceeVoies(lycee);
                  return (
                    <td key={lycee.id}>
                      {voies.length ? (
                        <div className="lycee-tags compare-tags">
                          {voies.map((voie) => (
                            <span className="tag tag-voie" key={voie}>
                              {VOIE_SHORT[voie]}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="compare-muted">Non précisé</span>
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <th scope="row">
                  <BedDouble size={14} /> Internat
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    <OptionCell value={lycee.hebergement} icon={BedDouble} label="Oui, internat" />
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <UtensilsCrossed size={14} /> Restauration
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    <OptionCell value={lycee.restauration} icon={UtensilsCrossed} label="Oui, cantine" />
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <GraduationCap size={14} /> Apprentissage
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    <OptionCell value={lycee.apprentissage} icon={GraduationCap} label="Oui" />
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <MapPin size={14} /> Adresse
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    {[lycee.adresse, `${lycee.cp} ${lycee.commune}`.trim()]
                      .filter(Boolean)
                      .join(', ') || <span className="compare-muted">Non précisée</span>}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <Phone size={14} /> Téléphone
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    {lycee.telephone ? (
                      <a href={`tel:${lycee.telephone.replace(/\s/g, '')}`}>
                        {formatPhone(lycee.telephone)}
                      </a>
                    ) : (
                      <span className="compare-muted">Non précisé</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <Mail size={14} /> E-mail
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id} className="compare-break">
                    {lycee.mail ? (
                      <a href={`mailto:${lycee.mail}`}>{lycee.mail}</a>
                    ) : (
                      <span className="compare-muted">Non précisé</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Spécialités et portes ouvertes</th>
                {selected.map((lycee) => {
                  const onisep = safeUrl(lycee.ficheOnisep);
                  return (
                    <td key={lycee.id}>
                      {onisep ? (
                        <a className="text-link" href={onisep} target="_blank" rel="noreferrer">
                          Voir la fiche Onisep
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <span className="compare-muted">Non disponible</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="results-note compare-note">
          <p>
            <strong>Spécialités et journées portes ouvertes :</strong> l’Annuaire de l’éducation ne
            donne pas ces informations. Ouvre la fiche Onisep du lycée ou son site pour les
            connaître. Les données viennent de ta liste enregistrée : rien n’est redemandé sur
            Internet.
          </p>
        </div>

        <div className="fiche-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
