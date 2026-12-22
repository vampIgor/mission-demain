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
import { useI18n } from '../lib/i18n.jsx';

const MAX_COMPARE = 3;

function safeUrl(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}

function formatDistance(km, t, formatNumber) {
  if (typeof km !== 'number') return t('lycees.distance.unknown');
  if (km < 1) {
    return t('lycees.distance.meters', { value: formatNumber(Math.round(km * 1000)) });
  }
  return t('lycees.distance.km', {
    value: formatNumber(km, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  });
}

function formatPhone(phone) {
  return phone.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
}

function ouiNon(value, t) {
  if (value === 1) return t('lycees.compare.yes');
  if (value === 0) return t('lycees.compare.no');
  return t('lycees.compare.notSpecified');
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
  const { t } = useI18n();
  if (value === 1) {
    return (
      <span className="compare-option yes">
        <Icon size={14} /> {label}
      </span>
    );
  }
  return <span className="compare-muted">{ouiNon(value, t)}</span>;
}

export default function ComparateurLycees({ lycees, onClose }) {
  const { t, formatNumber } = useI18n();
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
        aria-label={t('lycees.compare.dialogAria')}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="fiche-close"
          ref={closeRef}
          onClick={onClose}
          aria-label={t('lycees.compare.closeAria')}
        >
          <X size={18} />
        </button>

        <div className="fiche-head compare-head">
          <span className="fiche-emoji" aria-hidden="true">
            <GitCompare size={26} />
          </span>
          <div>
            <span className="pack-label">{t('lycees.compare.savedLabel')}</span>
            <h2>{t('lycees.compare.title')}</h2>
          </div>
        </div>

        <p className="fiche-pitch">
          {canPick
            ? t('lycees.compare.introPick', { selected: selected.length, max: MAX_COMPARE })
            : t('lycees.compare.intro')}
        </p>

        {canPick && (
          <div className="compare-picker" role="group" aria-label={t('lycees.compare.pickerAria')}>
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
                  title={blocked ? t('lycees.compare.blockedTitle') : undefined}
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
              <MapIcon size={14} /> {t('lycees.compare.mapLink')}
            </a>
            <span className="compare-toolbar-note">{t('lycees.compare.mapNote')}</span>
          </div>
        )}

        <p className="compare-hint">{t('lycees.compare.hint')}</p>

        <div
          className="compare-scroll"
          tabIndex={0}
          role="region"
          aria-label={t('lycees.compare.tableAria')}
        >
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col" className="compare-criterion">
                  {t('lycees.compare.criterion')}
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
                <th scope="row">{t('lycees.compare.rows.statut')}</th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    {lycee.statut ? (
                      <span className={`tag ${lycee.statut === 'Public' ? 'tag-public' : 'tag-prive'}`}>
                        {lycee.statut === 'Public'
                          ? t('lycees.statutPublic')
                          : t('lycees.statutPrive')}
                      </span>
                    ) : (
                      <span className="compare-muted">{t('lycees.compare.notSpecified')}</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">{t('lycees.compare.rows.distance')}</th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    <span className="tag tag-saved">
                      {t('lycees.compare.atDistance', {
                        distance: formatDistance(lycee.distance, t, formatNumber),
                      })}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">{t('lycees.compare.rows.voies')}</th>
                {selected.map((lycee) => {
                  const voies = lyceeVoies(lycee);
                  return (
                    <td key={lycee.id}>
                      {voies.length ? (
                        <div className="lycee-tags compare-tags">
                          {voies.map((voie) => (
                            <span className="tag tag-voie" key={voie}>
                              {t(`lycees.voieShort.${voie}`)}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="compare-muted">{t('lycees.compare.notSpecified')}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <th scope="row">
                  <BedDouble size={14} /> {t('lycees.compare.rows.internat')}
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    <OptionCell
                      value={lycee.hebergement}
                      icon={BedDouble}
                      label={t('lycees.compare.yesInternat')}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <UtensilsCrossed size={14} /> {t('lycees.compare.rows.restauration')}
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    <OptionCell
                      value={lycee.restauration}
                      icon={UtensilsCrossed}
                      label={t('lycees.compare.yesCantine')}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <GraduationCap size={14} /> {t('lycees.compare.rows.apprentissage')}
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    <OptionCell
                      value={lycee.apprentissage}
                      icon={GraduationCap}
                      label={t('lycees.compare.yes')}
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <MapPin size={14} /> {t('lycees.compare.rows.adresse')}
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    {[lycee.adresse, `${lycee.cp} ${lycee.commune}`.trim()]
                      .filter(Boolean)
                      .join(', ') || (
                      <span className="compare-muted">{t('lycees.compare.notSpecifiedF')}</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <Phone size={14} /> {t('lycees.compare.rows.telephone')}
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id}>
                    {lycee.telephone ? (
                      <a href={`tel:${lycee.telephone.replace(/\s/g, '')}`}>
                        {formatPhone(lycee.telephone)}
                      </a>
                    ) : (
                      <span className="compare-muted">{t('lycees.compare.notSpecified')}</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">
                  <Mail size={14} /> {t('lycees.compare.rows.mail')}
                </th>
                {selected.map((lycee) => (
                  <td key={lycee.id} className="compare-break">
                    {lycee.mail ? (
                      <a href={`mailto:${lycee.mail}`}>{lycee.mail}</a>
                    ) : (
                      <span className="compare-muted">{t('lycees.compare.notSpecified')}</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">{t('lycees.compare.rows.specialites')}</th>
                {selected.map((lycee) => {
                  const onisep = safeUrl(lycee.ficheOnisep);
                  return (
                    <td key={lycee.id}>
                      {onisep ? (
                        <a className="text-link" href={onisep} target="_blank" rel="noreferrer">
                          {t('lycees.compare.onisepLink')}
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <span className="compare-muted">{t('lycees.compare.notAvailable')}</span>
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
            <strong>{t('lycees.compare.noteStrong')}</strong> {t('lycees.compare.note')}
          </p>
        </div>

        <div className="fiche-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            {t('lycees.compare.close')}
          </button>
        </div>
      </div>
    </div>
  );
}
