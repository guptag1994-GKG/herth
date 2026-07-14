import { useState } from 'react';
import { Plus, Check, Trash2 } from 'lucide-react';
import { todayKey } from '../lib/storage.js';

export default function Habits({ habits, onChange }) {
  const [newHabit, setNewHabit] = useState('');
  const today = todayKey();

  const addHabit = () => {
    if (!newHabit.trim()) return;
    onChange([...habits, { id: crypto.randomUUID(), name: newHabit.trim(), completedDates: [] }]);
    setNewHabit('');
  };

  const toggleToday = (id) => {
    onChange(
      habits.map((h) => {
        if (h.id !== id) return h;
        const done = (h.completedDates || []).includes(today);
        const completedDates = done
          ? h.completedDates.filter((d) => d !== today)
          : [...(h.completedDates || []), today];
        return { ...h, completedDates };
      })
    );
  };

  const removeHabit = (id) => {
    onChange(habits.filter((h) => h.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="font-display text-3xl mb-1">Habits</h1>
      <p className="text-muted mb-8">Small and repeatable beats big and occasional.</p>

      <div className="flex gap-2 mb-8">
        <input
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addHabit()}
          placeholder="e.g. Ten minutes outside"
          className="focus-ring flex-1 bg-surface border border-hairline rounded-xl px-4 py-2.5 placeholder:text-muted/60"
        />
        <button
          onClick={addHabit}
          className="focus-ring bg-surface2 border border-hairline hover:border-ember rounded-xl px-4 py-2.5 transition-colors"
        >
          <Plus size={18} />
        </button>
      </div>

      <div className="space-y-2">
        {habits.map((h) => {
          const done = (h.completedDates || []).includes(today);
          const streak = (h.completedDates || []).length;
          return (
            <div
              key={h.id}
              className="flex items-center justify-between bg-surface border border-hairline rounded-xl px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleToday(h.id)}
                  className={`focus-ring w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                    done ? 'bg-moss border-moss text-charcoal' : 'border-hairline text-muted hover:border-moss'
                  }`}
                >
                  {done && <Check size={16} />}
                </button>
                <div>
                  <p className={done ? 'text-ink' : 'text-ink'}>{h.name}</p>
                  <p className="text-xs text-muted">{streak} total check-ins</p>
                </div>
              </div>
              <button
                onClick={() => removeHabit(h.id)}
                className="focus-ring text-muted hover:text-red-400 p-1"
              >
                <Trash2 size={16} />
              </button>
            </div>
          );
        })}
        {habits.length === 0 && (
          <p className="text-muted text-sm text-center py-10">
            Add one small habit to start tending.
          </p>
        )}
      </div>
    </div>
  );
}
