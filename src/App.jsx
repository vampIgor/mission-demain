import { useCallback, useEffect, useState } from 'react';
import ProfilePicker from './components/ProfilePicker.jsx';
import ProfileApp from './components/ProfileApp.jsx';
import { isLang } from './lib/lang.js';
import {
  clearLastProfileId,
  createProfile,
  deleteProfileData,
  loadDeviceLang,
  loadLastProfileId,
  loadProfiles,
  saveDeviceLang,
  saveLastProfileId,
  saveProfiles,
} from './lib/profiles.js';

export default function App() {
  const [profiles, setProfiles] = useState(loadProfiles);
  const [deviceLang, setDeviceLang] = useState(() => loadDeviceLang());
  // Au chargement, on rouvre le dernier profil utilisé s’il existe encore.
  const [activeId, setActiveId] = useState(() => {
    const lastId = loadLastProfileId();
    return loadProfiles().some((profile) => profile.id === lastId) ? lastId : null;
  });

  const active = profiles.find((profile) => profile.id === activeId) || null;
  const activeLang = active && isLang(active.lang) ? active.lang : deviceLang;

  useEffect(() => {
    saveProfiles(profiles);
  }, [profiles]);

  useEffect(() => {
    if (activeId) saveLastProfileId(activeId);
  }, [activeId]);

  useEffect(() => {
    document.documentElement.lang = active ? activeLang : deviceLang;
  }, [active, activeLang, deviceLang]);

  const handleCreate = (name) => {
    const profile = createProfile(name, deviceLang);
    setProfiles((list) => [...list, profile]);
    setActiveId(profile.id);
  };

  const updateProfile = useCallback((id, patch) => {
    setProfiles((list) => list.map((profile) => (profile.id === id ? { ...profile, ...patch } : profile)));
  }, []);

  // Langue choisie : gardée sur l’appareil (écran de choix) et dans le profil.
  const handleDeviceLanguage = useCallback((lang) => {
    if (!isLang(lang)) return;
    saveDeviceLang(lang);
    setDeviceLang(lang);
  }, []);

  const handleProfileLanguage = useCallback(
    (lang) => {
      if (!isLang(lang)) return;
      saveDeviceLang(lang);
      setDeviceLang(lang);
      if (activeId) updateProfile(activeId, { lang });
    },
    [activeId, updateProfile]
  );

  const handleDelete = (id) => {
    setProfiles((list) => list.filter((profile) => profile.id !== id));
    deleteProfileData(id);
    if (loadLastProfileId() === id) clearLastProfileId();
  };

  if (!active) {
    return (
      <ProfilePicker
        profiles={profiles}
        onSelect={(id) => setActiveId(id)}
        onCreate={handleCreate}
        onDelete={handleDelete}
        lang={deviceLang}
        onChangeLang={handleDeviceLanguage}
      />
    );
  }

  return (
    <ProfileApp
      key={active.id}
      profile={active}
      lang={activeLang}
      onSetLanguage={handleProfileLanguage}
      onUpdate={updateProfile}
      onSwitchProfile={() => setActiveId(null)}
    />
  );
}
