import { useMemo, useState } from 'react';
import EmberStreak from './EmberStreak.jsx';
import MoodPicker from './MoodPicker.jsx';
import { computeStreak, store, todayKey } from '../lib/storage.js';

export default function Dashboard({ profile, entries, habits, onQuickEntry, onNavigate }) {
  const [mood, setMood] = useState(null);
  const streak = useMemo(() => computeStreak(entries, habits), [entries, habits]);
  const todaysHabits = habits.filter((h) => (h.completedDates || []).includes(todayKey()));

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-start justify-between mb-10">
        <div>
          <p className="text-muted mb-1">{greeting}, {profile.name}</p>
          <h1 className="font-display text-3xl">How are you settling in today?</h1>
        </div>
        <EmberStreak streak={streak} />
      </div>

      <div className="bg-surface border border-hairline rounded-2xl p-6 mb-6">
        <h2 className="text-sm text-muted mb-3">One-tap check-in</h2>
        <MoodPicker value={mood} onChange={setMood} />
        {mood && (
          <button
            onClick={() => {
              onQuickEntry(mood);
              setMood(null);
            }}
            className="focus-ring mt-4 text-sm bg-ember text-charcoal font-semibold rounded-lg px-4 py-2 hover:bg-emberDim transition-colors"
          >
            Log it
          </button>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => onNavigate('journal')}
          className="focus-ring text-left bg-surface border border-hairline rounded-2xl p-5 hover:border-muted transition-colors"
        >
          <p className="text-sm text-muted mb-1">Journal</p>
          <p className="font-display text-xl mb-2">{entries.length} entries so far</p>
          <p className="text-sm text-muted">Write through what's on your mind →</p>
        </button>
        <button
          onClick={() => onNavigate('habits')}
          className="focus-ring text-left bg-surface border border-hairline rounded-2xl p-5 hover:border-muted transition-colors"
        >
          <p className="text-sm text-muted mb-1">Habits</p>
          <p className="font-display text-xl mb-2">
            {todaysHabits.length} / {habits.length} done today
          </p>
          <p className="text-sm text-muted">Keep the small things small →</p>
        </button>
      </div>

      <button
        onClick={() => onNavigate('chat')}
        className="focus-ring w-full text-left bg-gradient-to-br from-surface to-surface2 border border-hairline rounded-2xl p-5 hover:border-ember/50 transition-colors"
      >
        <p className="text-sm text-muted mb-1">Talk it through</p>
        <p className="font-display text-xl">Sit with Ember for a few minutes →</p>
      </button>
    </div>
  );
}
