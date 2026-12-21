import { useCallback, useEffect, useState } from 'react';
import ProfilePicker from './components/ProfilePicker.jsx';
import ProfileApp from './components/ProfileApp.jsx';
import {
  clearLastProfileId,
  createProfile,
  deleteProfileData,
  loadLastProfileId,
  loadProfiles,
  saveLastProfileId,
  saveProfiles,
} from './lib/profiles.js';

export default function App() {
  const [profiles, setProfiles] = useState(loadProfiles);
  // Au chargement, on rouvre le dernier profil utilisé s’il existe encore.
  const [activeId, setActiveId] = useState(() => {
    const lastId = loadLastProfileId();
    return loadProfiles().some((profile) => profile.id === lastId) ? lastId : null;
  });

  useEffect(() => {
    saveProfiles(profiles);
  }, [profiles]);

  useEffect(() => {
    if (activeId) saveLastProfileId(activeId);
  }, [activeId]);

  const active = profiles.find((profile) => profile.id === activeId) || null;

  const handleCreate = (name) => {
    const profile = createProfile(name);
    setProfiles((list) => [...list, profile]);
    setActiveId(profile.id);
  };

  const updateProfile = useCallback((id, patch) => {
    setProfiles((list) => list.map((profile) => (profile.id === id ? { ...profile, ...patch } : profile)));
  }, []);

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
      />
    );
  }

  return (
    <ProfileApp
      key={active.id}
      profile={active}
      onUpdate={updateProfile}
      onSwitchProfile={() => setActiveId(null)}
    />
  );
}
