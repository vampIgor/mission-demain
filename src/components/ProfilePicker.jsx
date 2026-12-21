import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, GraduationCap, Trash2, UserPlus, Users } from 'lucide-react';
import { computeProfile, isQuizComplete } from '../lib/orientation.js';
import { levelInfo, xpTotal } from '../lib/game.js';
import {
  MAX_PROFILE_NAME,
  cleanProfileName,
  isNameTaken,
  profileInitial,
} from '../lib/profiles.js';
import InfoPage from './InfoPage.jsx';
import SiteFooter from './SiteFooter.jsx';

function profileStatus(profile) {
  const xp = xpTotal(profile.game);
  const level = levelInfo(xp);
  if (isQuizComplete(profile.answers)) {
    const { archetype } = computeProfile(profile.answers);
    return `Niv. ${level.index + 1} · ${xp} XP · ${archetype}`;
  }
  return xp > 0 ? `Niv. ${level.index + 1} · ${xp} XP · test à finir` : 'Test pas encore fait';
}

export default function ProfilePicker({ profiles, onSelect, onCreate, onDelete }) {
  const [name, setName] = useState('');
  const [confirmId, setConfirmId] = useState(null);
  const [info, setInfo] = useState(null);
  const inputRef = useRef(null);
  const clean = cleanProfileName(name);
  const hasProfiles = profiles.length > 0;
  const taken = isNameTaken(profiles, clean);

  const entries = useMemo(
    () => profiles.map((profile) => ({ profile, status: profileStatus(profile) })),
    [profiles]
  );

  // Si le dernier profil vient d'être supprimé, le champ redevient le point de départ.
  useEffect(() => {
    if (!hasProfiles) inputRef.current?.focus();
  }, [hasProfiles]);

  const submit = (event) => {
    event.preventDefault();
    if (!clean || taken) return;
    onCreate(clean);
  };

  if (info) {
    return (
      <div className="app picker legal-standalone">
        <header className="topbar">
          <div className="container topbar-inner">
            <button
              type="button"
              className="brand"
              onClick={() => setInfo(null)}
              aria-label="Mission Demain, retour à l’accueil"
            >
              <span className="brand-mark">
                <GraduationCap size={20} strokeWidth={2.2} />
              </span>
              <span className="brand-name">
                Mission <span>Demain</span>
              </span>
            </button>
            <span className="picker-top-note">Tes réponses restent sur cet appareil</span>
          </div>
        </header>
        <main className="legal-main">
          <InfoPage
            page={info}
            onBack={() => setInfo(null)}
            backLabel="Retour à l’accueil"
            onOpenPage={setInfo}
            reportSource="Choix du profil"
          />
        </main>
        <SiteFooter onOpenInfo={setInfo} />
      </div>
    );
  }

  return (
    <div className="app picker">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <span className="brand-mark">
              <GraduationCap size={20} strokeWidth={2.2} />
            </span>
            <span className="brand-name">
              Mission <span>Demain</span>
            </span>
          </div>
          <span className="picker-top-note">Tes réponses restent sur cet appareil</span>
        </div>
      </header>

      <main className="picker-main">
        <div className="container">
          <div className="picker-card">
            <span className="eyebrow">
              <Users size={14} /> Plusieurs personnes sur cet ordinateur ?
            </span>
            <h1>{hasProfiles ? 'Qui es-tu ?' : 'Bienvenue ! Comment tu t’appelles ?'}</h1>
            <p className="picker-lead">
              {hasProfiles
                ? 'Choisis ton profil pour retrouver tes réponses, tes XP et tes lycées gardés. Chacun a son propre espace.'
                : 'Crée ton profil avec ton prénom ou un surnom. Tu pourras en créer d’autres plus tard si vous êtes plusieurs à utiliser cet ordinateur.'}
            </p>

            {hasProfiles && (
              <ul className="picker-list" aria-label="Profils enregistrés">
                {entries.map(({ profile, status }) => {
                  const confirming = confirmId === profile.id;
                  return (
                    <li className="picker-row" key={profile.id}>
                      <button
                        type="button"
                        className="picker-item"
                        onClick={() => onSelect(profile.id)}
                      >
                        <span className="picker-avatar" aria-hidden="true">
                          {profileInitial(profile.name)}
                        </span>
                        <span className="picker-item-main">
                          <strong>{profile.name}</strong>
                          <small>{status}</small>
                        </span>
                        <span className="picker-item-go" aria-hidden="true">
                          <ArrowRight size={18} />
                        </span>
                      </button>

                      {confirming ? (
                        <span className="picker-confirm" role="group" aria-label={`Supprimer ${profile.name}`}>
                          <button
                            type="button"
                            className="picker-confirm-yes"
                            onClick={() => {
                              setConfirmId(null);
                              onDelete(profile.id);
                            }}
                          >
                            Effacer
                          </button>
                          <button
                            type="button"
                            className="picker-confirm-no"
                            onClick={() => setConfirmId(null)}
                          >
                            Annuler
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="picker-delete"
                          onClick={() => setConfirmId(profile.id)}
                          aria-label={`Supprimer le profil de ${profile.name}`}
                          title="Supprimer ce profil"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            <form className="picker-form" onSubmit={submit}>
              <label className="picker-form-title" htmlFor="picker-name">
                {hasProfiles ? (
                  <>
                    <UserPlus size={16} /> Créer un nouveau profil
                  </>
                ) : (
                  <>
                    <UserPlus size={16} /> Ton prénom ou un surnom
                  </>
                )}
              </label>
              <div className="picker-form-row">
                <input
                  id="picker-name"
                  ref={inputRef}
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Ex : Léa, Tom, Moi…"
                  maxLength={MAX_PROFILE_NAME}
                  autoComplete="off"
                  autoFocus={!hasProfiles}
                  aria-describedby="picker-name-hint"
                  aria-invalid={taken}
                />
                <button className="btn btn-primary" type="submit" disabled={!clean || taken}>
                  {hasProfiles ? 'Créer et entrer' : 'Entrer'}
                  <ArrowRight size={17} />
                </button>
              </div>
              <p
                id="picker-name-hint"
                className={`picker-hint ${taken ? 'error' : ''}`}
                aria-live="polite"
              >
                {taken
                  ? 'Ce nom est déjà utilisé. Choisis-en un autre, par exemple en ajoutant un chiffre.'
                  : 'Pas de compte, pas de mot de passe : tout reste dans ce navigateur.'}
              </p>
            </form>
          </div>
        </div>
      </main>
      <SiteFooter onOpenInfo={setInfo} />
    </div>
  );
}
