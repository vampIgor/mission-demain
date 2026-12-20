import { useCallback, useEffect, useState } from 'react';
import ProfilePicker from './components/ProfilePicker.jsx';
import ProfileApp from './components/ProfileApp.jsx';
import { createProfile, deleteProfileData, loadProfiles, saveProfiles } from './lib/profiles.js';

export default function App() {
  const [profiles, setProfiles] = useState(loadProfiles);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    saveProfiles(profiles);
  }, [profiles]);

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
