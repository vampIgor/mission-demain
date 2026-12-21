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
import { fetchLyceesNear, geocodeAddress, hasVoie, lyceeVoies } from '../lib/lycees.js';
import { LYCEE_RADIUS_OPTIONS as RADIUS_OPTIONS, loadLyceesPrefs, saveLyceesPrefs } from '../lib/profiles.js';

const ERROR_MESSAGES = {
  ADRESSE_COURTE: 'Écris une adresse ou un code postal un peu plus complet.',
  ADRESSE_INTROUVABLE:
    'Je n’ai pas trouvé cette adresse. Essaie par exemple « 59000 Lille » ou « 12 rue de la République, Lyon ».',
  RESEAU: 'Problème de connexion. Vérifie ton réseau puis réessaie.',
  GEO_INDISPO: 'Le service d’adresses ne répond pas pour le moment. Réessaie dans un instant.',
  LYCEES_INDISPO: 'Le service des lycées ne répond pas pour le moment. Réessaie dans un instant.',
};

const VOIE_SHORT = {
  general: 'Général',
  techno: 'Techno',
  pro: 'Pro',
};

const VOIE_LABELS = {
  general: 'Lycée général',
  techno: 'Lycée technologique',
  pro: 'Lycée professionnel',
};

function safeUrl(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}

function formatDistance(km) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace('.', ',')} km`;
}

function formatPhone(phone) {
  return phone.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
}

function LyceeCard({ lycee, recommendedVoie, saved, onToggleSave, onOpenOnisep }) {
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
            {lycee.statut_public_prive}
          </span>
          {voies.map((voie) => (
            <span className="tag tag-voie" key={voie}>
              {VOIE_SHORT[voie]}
            </span>
          ))}
          {matches && (
            <span className="tag tag-match">
              <Check size={12} /> Correspond à ta voie
            </span>
          )}
          {saved && (
            <span className="tag tag-saved">
              <BookmarkCheck size={12} /> Dans ma liste
            </span>
          )}
        </div>

        <h3>{lycee.nom_etablissement}</h3>
        <p className="lycee-nature">{lycee.libelle_nature}</p>
        <p className="lycee-address">
          <MapPin size={15} />
          {address || lycee.nom_commune}
        </p>

        <div className="lycee-features">
          {lycee.hebergement === 1 && (
            <span>
              <BedDouble size={14} /> Internat
            </span>
          )}
          {lycee.restauration === 1 && (
            <span>
              <UtensilsCrossed size={14} /> Restauration
            </span>
          )}
          {lycee.apprentissage === '1' && (
            <span>
              <GraduationCap size={14} /> Apprentissage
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
            {saved ? 'Gardé dans ma liste' : 'Garder ce lycée'}
          </button>
          {onisep && (
            <a
              className="btn btn-small btn-primary"
              href={onisep}
              target="_blank"
              rel="noreferrer"
              onClick={() => onOpenOnisep(lycee.identifiant_de_l_etablissement)}
            >
              Fiche Onisep
              <ExternalLink size={14} />
            </a>
          )}
          {web && (
            <a className="btn btn-small btn-outline" href={web} target="_blank" rel="noreferrer">
              <Globe size={14} />
              Site du lycée
            </a>
          )}
          <a className="btn btn-small btn-outline" href={mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={14} />
            Itinéraire
          </a>
        </div>
      </div>

      <div className="lycee-side">
        <span className="distance-pill">{formatDistance(lycee.distance)}</span>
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
      setError(ERROR_MESSAGES.ADRESSE_COURTE);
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
      setError(ERROR_MESSAGES[err.message] || ERROR_MESSAGES.RESEAU);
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
              <MapPin size={14} /> Lycées près de moi
            </span>
            <h1>Quel lycée autour de chez toi ?</h1>
            <p>
              Indique ton adresse ou simplement ton code postal. On te montre les lycées publics et
              privés dans le rayon choisi, du plus proche au plus éloigné.
            </p>
          </div>

          {!profile && (
            <div className="inline-invite">
              <span className="inline-invite-icon">
                <Sparkles size={18} />
              </span>
              <p>
                <strong>Astuce :</strong> fais d’abord le test de 3 minutes pour connaître ta voie et
                repérer les lycées qui y correspondent.
              </p>
              <button className="btn btn-small btn-primary" onClick={onGoQuiz}>
                Faire le test
                <ArrowRight size={15} />
              </button>
            </div>
          )}

          <form className="search-card" onSubmit={runSearch}>
            <div className="search-row">
              <label className="field field-grow">
                <span className="field-label">Ton adresse ou ton code postal</span>
                <div className="input-wrap">
                  <Search size={18} />
                  <input
                    type="text"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="Ex : 12 rue de la République, 59000 Lille"
                    autoComplete="street-address"
                  />
                </div>
              </label>

              <label className="field">
                <span className="field-label">Rayon autour de toi</span>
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
                {loading ? 'Recherche…' : 'Chercher'}
              </button>
            </div>

            <div className="filters">
              <div className="filter-group">
                <span className="filter-label">Voie</span>
                <div className="segmented">
                  {[
                    { id: 'all', label: 'Toutes' },
                    { id: 'general', label: 'Général' },
                    { id: 'techno', label: 'Techno' },
                    { id: 'pro', label: 'Pro' },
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
                <span className="filter-label">Statut</span>
                <div className="segmented">
                  {[
                    { id: 'all', label: 'Tous' },
                    { id: 'Public', label: 'Public' },
                    { id: 'Privé', label: 'Privé' },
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
                  Ma voie conseillée : {VOIE_LABELS[recommendedVoie]}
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
                  Mes lycées gardés ({game.lycees.length})
                </button>
              )}
            </div>
          </form>

          {status === 'error' && (
            <div className="alert" role="alert">
              <CircleAlert size={18} />
              <p>{error}</p>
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
              <h2>Tes résultats apparaîtront ici.</h2>
              <p>
                Renseigne ton adresse ou ton code postal plus haut, puis clique sur « Chercher ».
                Aucune inscription n’est nécessaire.
              </p>
            </div>
          )}

          {!loading && status === 'success' && (
            <div className="results-block">
              <div className="results-head">
                <div>
                  <h2>
                    {filtered.length} lycée{filtered.length > 1 ? 's' : ''} trouvé
                    {filtered.length > 1 ? 's' : ''}
                  </h2>
                  <p>
                    À moins de {radius} km de <strong>{origin?.city}</strong>
                    {origin?.postcode ? ` (${origin.postcode})` : ''}, du plus proche au plus éloigné.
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
                    Réinitialiser les filtres
                  </button>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="empty-state small">
                  <div className="empty-icon">
                    <MapPin size={26} />
                  </div>
                  <h2>{savedOnly ? 'Aucun lycée gardé avec ces filtres.' : 'Aucun lycée avec ces critères.'}</h2>
                  <p>
                    {savedOnly
                      ? 'Enlève un filtre (voie, statut) ou ajoute des lycées à ta liste avec « Garder ce lycée ».'
                      : 'Essaie d’élargir le rayon ou d’enlever un filtre (voie ou statut). Certains lycées n’ont pas de voie technologique ou professionnelle.'}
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
                        Afficher plus de lycées ({filtered.length - visible.length} restants)
                      </button>
                    </div>
                  )}

                  <div className="results-note">
                    <p>
                      <strong>Bon à savoir :</strong> ce fichier officiel indique la voie de chaque
                      lycée (général, techno, pro) mais pas le détail des spécialités ni des options.
                      Pour les spécialités, les langues ou les sections particulières, ouvre la{' '}
                      <strong>fiche Onisep</strong> du lycée ou va à ses journées portes ouvertes. La
                      carte scolaire de ton académie peut aussi limiter les lycées que tu peux
                      choisir.
                    </p>
                    <p>
                      <strong>Liens officiels :</strong> le site du lycée et la fiche Onisep viennent
                      de l’annuaire de l’État. Certaines fiches ne sont pas à jour : si un lien ne
                      s’ouvre pas, cherche le lycée par son nom sur un moteur de recherche.
                    </p>
                    <p>
                      Données : Annuaire de l’éducation (Ministère de l’Éducation nationale), licence
                      ouverte. Adresses : Base Adresse Nationale.
                    </p>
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
