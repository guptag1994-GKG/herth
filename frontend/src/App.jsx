import { useEffect, useState } from 'react';
import Onboarding from './components/Onboarding.jsx';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './components/Dashboard.jsx';
import Journal from './components/Journal.jsx';
import Habits from './components/Habits.jsx';
import Chat from './components/Chat.jsx';
import { store, todayKey } from './lib/storage.js';

export default function App() {
  const [profile, setProfile] = useState(() => store.getProfile());
  const [tab, setTab] = useState('dashboard');
  const [entries, setEntries] = useState(() => store.getEntries());
  const [habits, setHabits] = useState(() => store.getHabits());
  const [chatMessages, setChatMessages] = useState(() => store.getChat());

  useEffect(() => {
    if (profile) store.setProfile(profile);
  }, [profile]);

  useEffect(() => {
    store.setHabits(habits);
  }, [habits]);

  useEffect(() => {
    store.setChat(chatMessages);
  }, [chatMessages]);

  if (!profile) {
    return <Onboarding onComplete={setProfile} />;
  }

  const addEntry = (entry) => {
    const updated = store.addEntry(entry);
    setEntries(updated);
  };

  const quickEntry = (mood) => {
    addEntry({
      id: crypto.randomUUID(),
      date: todayKey(),
      timestamp: new Date().toISOString(),
      text: '(quick check-in, no note)',
      mood,
      reflection: null
    });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Sidebar active={tab} onNavigate={setTab} name={profile.name} />
      <main className="flex-1">
        {tab === 'dashboard' && (
          <Dashboard
            profile={profile}
            entries={entries}
            habits={habits}
            onQuickEntry={quickEntry}
            onNavigate={setTab}
          />
        )}
        {tab === 'journal' && <Journal entries={entries} onAddEntry={addEntry} />}
        {tab === 'habits' && <Habits habits={habits} onChange={setHabits} />}
        {tab === 'chat' && (
          <Chat profile={profile} messages={chatMessages} onChange={setChatMessages} />
        )}
      </main>
    </div>
  );
}
