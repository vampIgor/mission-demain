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
import { I18nProvider, useT } from '../lib/i18n.jsx';
import InfoPage from './InfoPage.jsx';
import LanguageSelect from './LanguageSelect.jsx';
import SiteFooter from './SiteFooter.jsx';

function profileStatus(profile, t) {
  const xp = xpTotal(profile.game);
  const level = levelInfo(xp, t);
  if (isQuizComplete(profile.answers)) {
    const { top } = computeProfile(profile.answers);
    return t('picker.statusComplete', { level: level.index + 1, xp, archetype: t(`donnees.dim.${top}.archetype`) });
  }
  return xp > 0
    ? t('picker.statusInProgress', { level: level.index + 1, xp })
    : t('picker.statusNone');
}

export default function ProfilePicker(props) {
  return (
    <I18nProvider lang={props.lang}>
      <ProfilePickerInner {...props} />
    </I18nProvider>
  );
}

function ProfilePickerInner({ profiles, onSelect, onCreate, onDelete, lang, onChangeLang }) {
  const t = useT();
  const [name, setName] = useState('');
  const [confirmId, setConfirmId] = useState(null);
  const [info, setInfo] = useState(null);
  const inputRef = useRef(null);
  const clean = cleanProfileName(name);
  const hasProfiles = profiles.length > 0;
  const taken = isNameTaken(profiles, clean);

  const entries = useMemo(
    () => profiles.map((profile) => ({ profile, status: profileStatus(profile, t) })),
    [profiles, t]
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
              aria-label={t('picker.brandHome')}
            >
              <span className="brand-mark">
                <GraduationCap size={20} strokeWidth={2.2} />
              </span>
              <span className="brand-name">
                Mission <span>Demain</span>
              </span>
            </button>
            <LanguageSelect lang={lang} onChange={onChangeLang} />
            <span className="picker-top-note">{t('picker.privacyNote')}</span>
          </div>
        </header>
        <main className="legal-main">
          <InfoPage
            page={info}
            onBack={() => setInfo(null)}
            backLabel={t('picker.backHome')}
            onOpenPage={setInfo}
            reportSource={t('picker.reportSource')}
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
          <LanguageSelect lang={lang} onChange={onChangeLang} />
          <span className="picker-top-note">{t('picker.privacyNote')}</span>
        </div>
      </header>

      <main className="picker-main">
        <div className="container">
          <div className="picker-card">
            <span className="eyebrow">
              <Users size={14} /> {t('picker.eyebrow')}
            </span>
            <h1>{hasProfiles ? t('picker.titleExisting') : t('picker.titleNew')}</h1>
            <p className="picker-lead">
              {hasProfiles ? t('picker.leadExisting') : t('picker.leadNew')}
            </p>

            {hasProfiles && (
              <ul className="picker-list" aria-label={t('picker.listLabel')}>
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
                        <span
                          className="picker-confirm"
                          role="group"
                          aria-label={t('picker.deleteGroupLabel', { name: profile.name })}
                        >
                          <button
                            type="button"
                            className="picker-confirm-yes"
                            onClick={() => {
                              setConfirmId(null);
                              onDelete(profile.id);
                            }}
                          >
                            {t('picker.erase')}
                          </button>
                          <button
                            type="button"
                            className="picker-confirm-no"
                            onClick={() => setConfirmId(null)}
                          >
                            {t('picker.cancel')}
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="picker-delete"
                          onClick={() => setConfirmId(profile.id)}
                          aria-label={t('picker.deleteAria', { name: profile.name })}
                          title={t('picker.deleteTitle')}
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
                    <UserPlus size={16} /> {t('picker.newProfile')}
                  </>
                ) : (
                  <>
                    <UserPlus size={16} /> {t('picker.nameLabel')}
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
                  placeholder={t('picker.namePlaceholder')}
                  maxLength={MAX_PROFILE_NAME}
                  autoComplete="off"
                  autoFocus={!hasProfiles}
                  aria-describedby="picker-name-hint"
                  aria-invalid={taken}
                />
                <button className="btn btn-primary" type="submit" disabled={!clean || taken}>
                  {hasProfiles ? t('picker.submitCreate') : t('picker.submitEnter')}
                  <ArrowRight size={17} />
                </button>
              </div>
              <p
                id="picker-name-hint"
                className={`picker-hint ${taken ? 'error' : ''}`}
                aria-live="polite"
              >
                {taken ? t('picker.takenHint') : t('picker.hint')}
              </p>
            </form>
          </div>
        </div>
      </main>
      <SiteFooter onOpenInfo={setInfo} />
    </div>
  );
}
