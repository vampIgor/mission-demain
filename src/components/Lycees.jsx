import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Bookmark,
  BookmarkCheck,
  Building2,
  Check,
  CircleAlert,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  fetchLyceesNear,
  geocodeAddress,
  hasVoie,
  localiserNatureLycee,
  lyceeVoies,
} from '../lib/lycees.js';
import { LYCEE_RADIUS_OPTIONS as RADIUS_OPTIONS, loadLyceesPrefs, saveLyceesPrefs } from '../lib/profiles.js';
import { useI18n } from '../lib/i18n.jsx';

// Code d’erreur renvoyé par la recherche → clé de traduction du message.
const ERROR_KEYS = {
  ADRESSE_COURTE: 'lycees.errors.short',
  ADRESSE_INTROUVABLE: 'lycees.errors.notFound',
  RESEAU: 'lycees.errors.network',
  GEO_INDISPO: 'lycees.errors.geo',
  LYCEES_INDISPO: 'lycees.errors.lycees',
};

function safeUrl(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}

function formatDistance(km, t, formatNumber) {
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

function LyceeCard({ lycee, recommendedVoie, saved, onToggleSave, onOpenOnisep }) {
  const { t, formatNumber } = useI18n();
  const voies = lyceeVoies(lycee);
  const matches = recommendedVoie && hasVoie(lycee, recommendedVoie);
  const web = safeUrl(lycee.web);
  const onisep = safeUrl(lycee.fiche_onisep);
  const addressParts = [lycee.adresse_1, `${lycee.code_postal || ''} ${lycee.nom_commune || ''}`.trim()];
  const address = addressParts.filter(Boolean).join(', ');
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    lycee.position.lat + ',' + lycee.position.lon
  )}`;

  return (
    <article className={`lycee-card ${matches ? 'matches' : ''} ${saved ? 'saved' : ''}`}>
      <div className="lycee-main">
        <div className="lycee-tags">
          <span className={`tag ${lycee.statut_public_prive === 'Public' ? 'tag-public' : 'tag-prive'}`}>
            {lycee.statut_public_prive === 'Public'
              ? t('lycees.statutPublic')
              : t('lycees.statutPrive')}
          </span>
          {voies.map((voie) => (
            <span className="tag tag-voie" key={voie}>
              {t(`lycees.voieShort.${voie}`)}
            </span>
          ))}
          {matches && (
            <span className="tag tag-match">
              <Check size={12} /> {t('lycees.card.matches')}
            </span>
          )}
          {saved && (
            <span className="tag tag-saved">
              <BookmarkCheck size={12} /> {t('lycees.card.inList')}
            </span>
          )}
        </div>

        <h3>{lycee.nom_etablissement}</h3>
        <p className="lycee-nature">{localiserNatureLycee(lycee.libelle_nature, t)}</p>
        <p className="lycee-address">
          <MapPin size={15} />
          {address || lycee.nom_commune}
        </p>

        <div className="lycee-features">
          {lycee.hebergement === 1 && (
            <span>
              <BedDouble size={14} /> {t('lycees.card.internat')}
            </span>
          )}
          {lycee.restauration === 1 && (
            <span>
              <UtensilsCrossed size={14} /> {t('lycees.card.restauration')}
            </span>
          )}
          {lycee.apprentissage === '1' && (
            <span>
              <GraduationCap size={14} /> {t('lycees.card.apprentissage')}
            </span>
          )}
        </div>

        <div className="lycee-actions">
          <button
            type="button"
            className={`btn btn-small ${saved ? 'btn-saved' : 'btn-outline'}`}
            onClick={() => onToggleSave(lycee)}
            aria-pressed={saved}
          >
            {saved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            {saved ? t('lycees.card.saved') : t('lycees.card.save')}
          </button>
          {onisep && (
            <a
              className="btn btn-small btn-primary"
              href={onisep}
              target="_blank"
              rel="noreferrer"
              onClick={() => onOpenOnisep(lycee.identifiant_de_l_etablissement)}
            >
              {t('lycees.card.onisep')}
              <ExternalLink size={14} />
            </a>
          )}
          {web && (
            <a className="btn btn-small btn-outline" href={web} target="_blank" rel="noreferrer">
              <Globe size={14} />
              {t('lycees.card.website')}
            </a>
          )}
          <a className="btn btn-small btn-outline" href={mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={14} />
            {t('lycees.card.itinerary')}
          </a>
        </div>
      </div>

      <div className="lycee-side">
        <span className="distance-pill">{formatDistance(lycee.distance, t, formatNumber)}</span>
        <div className="lycee-contact">
          {lycee.telephone && (
            <a href={`tel:${lycee.telephone.replace(/\s/g, '')}`}>
              <Phone size={14} />
              {formatPhone(lycee.telephone)}
            </a>
          )}
          {lycee.mail && (
            <a href={`mailto:${lycee.mail}`}>
              <Mail size={14} />
              {lycee.mail}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Lycees({
  profile,
  game,
  profileId,
  onGoQuiz,
  onSearchDone,
  onToggleLycee,
  onOpenOnisep,
}) {
  const { t } = useI18n();
  const [prefs] = useState(() => loadLyceesPrefs(profileId));
  const [address, setAddress] = useState(prefs.address);
  const [radius, setRadius] = useState(prefs.radius);
  const [voieFilter, setVoieFilter] = useState('all');
  const [statutFilter, setStatutFilter] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [origin, setOrigin] = useState(null);
  const [lycees, setLycees] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [visibleCount, setVisibleCount] = useState(30);
  const resultsRef = useRef(null);

  const recommendedVoie = profile?.recommendedVoie || null;

  useEffect(() => {
    if (status !== 'success') return;
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [status]);

  useEffect(() => {
    saveLyceesPrefs(profileId, { address, radius });
  }, [address, radius, profileId]);

  const runSearch = async (event) => {
    event?.preventDefault();
    if (!address.trim()) {
      setStatus('error');
      setError('ADRESSE_COURTE');
      return;
    }
    setStatus('loading');
    setError('');
    try {
      const place = await geocodeAddress(address);
      const found = await fetchLyceesNear(place.lat, place.lon, radius);
      setOrigin(place);
      setLycees(found);
      setVisibleCount(30);
      setStatus('success');
      setSavedOnly(false);
      onSearchDone();
    } catch (err) {
      setStatus('error');
      setError(ERROR_KEYS[err.message] ? err.message : 'RESEAU');
    }
  };

  const filtered = useMemo(() => {
    return lycees.filter((lycee) => {
      if (voieFilter !== 'all' && !hasVoie(lycee, voieFilter)) return false;
      if (statutFilter !== 'all' && lycee.statut_public_prive !== statutFilter) return false;
      if (savedOnly && !game.lycees.includes(lycee.identifiant_de_l_etablissement)) return false;
      return true;
    });
  }, [lycees, voieFilter, statutFilter, savedOnly, game.lycees]);

  const visible = filtered.slice(0, visibleCount);
  const loading = status === 'loading';

  return (
    <>
      <section className="section lycees-top">
        <div className="container">
          <div className="section-head left lycees-head">
            <span className="eyebrow">
              <MapPin size={14} /> {t('lycees.header.eyebrow')}
            </span>
            <h1>{t('lycees.header.title')}</h1>
            <p>{t('lycees.header.intro')}</p>
          </div>

          {!profile && (
            <div className="inline-invite">
              <span className="inline-invite-icon">
                <Sparkles size={18} />
              </span>
              <p>
                <strong>{t('lycees.header.tipStrong')}</strong> {t('lycees.header.tip')}
              </p>
              <button className="btn btn-small btn-primary" onClick={onGoQuiz}>
                {t('lycees.header.ctaQuiz')}
                <ArrowRight size={15} />
              </button>
            </div>
          )}

          <form className="search-card" onSubmit={runSearch}>
            <div className="search-row">
              <label className="field field-grow">
                <span className="field-label">{t('lycees.form.addressLabel')}</span>
                <div className="input-wrap">
                  <Search size={18} />
                  <input
                    type="text"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder={t('lycees.form.addressPlaceholder')}
                    autoComplete="street-address"
                  />
                </div>
              </label>

              <label className="field">
                <span className="field-label">{t('lycees.form.radiusLabel')}</span>
                <select value={radius} onChange={(event) => setRadius(Number(event.target.value))}>
                  {RADIUS_OPTIONS.map((km) => (
                    <option key={km} value={km}>
                      {km} km
                    </option>
                  ))}
                </select>
              </label>

              <button className="btn btn-primary btn-search" type="submit" disabled={loading}>
                {loading ? <RefreshCw size={17} className="spin" /> : <Search size={17} />}
                {loading ? t('lycees.form.searching') : t('lycees.form.search')}
              </button>
            </div>

            <div className="filters">
              <div className="filter-group">
                <span className="filter-label">{t('lycees.form.voie')}</span>
                <div className="segmented">
                  {[
                    { id: 'all', label: t('lycees.form.allVoies') },
                    { id: 'general', label: t('lycees.voieShort.general') },
                    { id: 'techno', label: t('lycees.voieShort.techno') },
                    { id: 'pro', label: t('lycees.voieShort.pro') },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={voieFilter === option.id ? 'active' : ''}
                      onClick={() => setVoieFilter(option.id)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <span className="filter-label">{t('lycees.form.statut')}</span>
                <div className="segmented">
                  {[
                    { id: 'all', label: t('lycees.form.allStatuts') },
                    { id: 'Public', label: t('lycees.statutPublic') },
                    { id: 'Privé', label: t('lycees.statutPrive') },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={statutFilter === option.id ? 'active' : ''}
                      onClick={() => setStatutFilter(option.id)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {recommendedVoie && (
                <button
                  type="button"
                  className={`suggest-btn ${voieFilter === recommendedVoie ? 'active' : ''}`}
                  onClick={() =>
                    setVoieFilter(voieFilter === recommendedVoie ? 'all' : recommendedVoie)
                  }
                >
                  <Sparkles size={15} />
                  {t('lycees.form.suggested', { voie: t(`lycees.voieLabels.${recommendedVoie}`) })}
                </button>
              )}

              {(game.lycees.length > 0 || savedOnly) && (
                <button
                  type="button"
                  className={`suggest-btn saved-toggle ${savedOnly ? 'active' : ''}`}
                  onClick={() => setSavedOnly((value) => !value)}
                  aria-pressed={savedOnly}
                >
                  <BookmarkCheck size={15} />
                  {t('lycees.form.savedList', { count: game.lycees.length })}
                </button>
              )}
            </div>
          </form>

          {status === 'error' && (
            <div className="alert" role="alert">
              <CircleAlert size={18} />
              <p>{t(ERROR_KEYS[error] || ERROR_KEYS.RESEAU)}</p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-tight lycees-results-section" ref={resultsRef}>
        <div className="container">
          {loading && (
            <div className="results-block">
              <div className="results-head">
                <div className="skeleton skeleton-line" style={{ width: '45%' }} />
              </div>
              {[0, 1, 2].map((item) => (
                <div className="lycee-card skeleton-card" key={item}>
                  <div className="skeleton skeleton-chip" />
                  <div className="skeleton skeleton-line" style={{ width: '60%' }} />
                  <div className="skeleton skeleton-line" style={{ width: '40%' }} />
                  <div className="skeleton skeleton-line" style={{ width: '80%' }} />
                </div>
              ))}
            </div>
          )}

          {!loading && status === 'idle' && (
            <div className="empty-state small">
              <div className="empty-icon teal">
                <Building2 size={26} />
              </div>
              <h2>{t('lycees.idle.title')}</h2>
              <p>{t('lycees.idle.body')}</p>
            </div>
          )}

          {!loading && status === 'success' && (
            <div className="results-block">
              <div className="results-head">
                <div>
                  <h2>{t('lycees.results.count', { count: filtered.length })}</h2>
                  <p>
                    {t('lycees.results.nearPrefix', { radius })}
                    <strong>{origin?.city}</strong>
                    {origin?.postcode
                      ? t('lycees.results.nearPostcode', { postcode: origin.postcode })
                      : ''}
                    {t('lycees.results.nearSuffix')}
                  </p>
                </div>
                {(voieFilter !== 'all' || statutFilter !== 'all' || savedOnly) && (
                  <button
                    className="btn btn-small btn-ghost"
                    onClick={() => {
                      setVoieFilter('all');
                      setStatutFilter('all');
                      setSavedOnly(false);
                    }}
                  >
                    {t('lycees.results.resetFilters')}
                  </button>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="empty-state small">
                  <div className="empty-icon">
                    <MapPin size={26} />
                  </div>
                  <h2>
                    {savedOnly
                      ? t('lycees.results.emptySaved')
                      : t('lycees.results.emptyFiltered')}
                  </h2>
                  <p>
                    {savedOnly
                      ? t('lycees.results.emptySavedBody')
                      : t('lycees.results.emptyFilteredBody')}
                  </p>
                </div>
              ) : (
                <>
                  <div className="lycees-list">
                    {visible.map((lycee) => {
                      const id = lycee.identifiant_de_l_etablissement;
                      return (
                        <LyceeCard
                          key={id}
                          lycee={lycee}
                          recommendedVoie={recommendedVoie}
                          saved={game.lycees.includes(id)}
                          onToggleSave={onToggleLycee}
                          onOpenOnisep={onOpenOnisep}
                        />
                      );
                    })}
                  </div>

                  {visible.length < filtered.length && (
                    <div className="load-more">
                      <button
                        className="btn btn-outline"
                        onClick={() => setVisibleCount((count) => count + 30)}
                      >
                        {t('lycees.results.more', { count: filtered.length - visible.length })}
                      </button>
                    </div>
                  )}

                  <div className="results-note">
                    <p>
                      <strong>{t('lycees.notes.goodStrong')}</strong> {t('lycees.notes.goodPrefix')}
                      <strong>{t('lycees.notes.goodLink')}</strong>
                      {t('lycees.notes.goodSuffix')}
                    </p>
                    <p>
                      <strong>{t('lycees.notes.officialStrong')}</strong>{' '}
                      {t('lycees.notes.official')}
                    </p>
                    <p>{t('lycees.notes.data')}</p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
