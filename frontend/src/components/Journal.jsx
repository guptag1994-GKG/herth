import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import MoodPicker from './MoodPicker.jsx';
import { reflectOnEntry } from '../lib/api.js';
import { todayKey } from '../lib/storage.js';

export default function Journal({ entries, onAddEntry }) {
  const [text, setText] = useState('');
  const [mood, setMood] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submit = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const reflection = await reflectOnEntry(text, mood);
      onAddEntry({
        id: crypto.randomUUID(),
        date: todayKey(),
        timestamp: new Date().toISOString(),
        text,
        mood,
        reflection
      });
      setText('');
      setMood(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="font-display text-3xl mb-1">Journal</h1>
      <p className="text-muted mb-8">Say it plainly. No one's grading the sentences.</p>

      <div className="bg-surface border border-hairline rounded-2xl p-5 mb-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind right now?"
          rows={5}
          className="focus-ring w-full bg-transparent placeholder:text-muted/60 resize-none outline-none mb-4"
        />
        <div className="flex items-center justify-between flex-wrap gap-3">
          <MoodPicker value={mood} onChange={setMood} />
          <button
            onClick={submit}
            disabled={loading || !text.trim()}
            className="focus-ring flex items-center gap-2 bg-ember hover:bg-emberDim disabled:opacity-40 disabled:cursor-not-allowed text-charcoal font-semibold rounded-lg px-4 py-2 transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {loading ? 'Reflecting…' : 'Save & reflect'}
          </button>
        </div>
        {error && <p className="text-sm text-red-400 mt-3">{error}</p>}
      </div>

      <div className="space-y-4">
        {entries.map((entry) => (
          <div key={entry.id} className="bg-surface border border-hairline rounded-2xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted font-mono">
                {new Date(entry.timestamp).toLocaleString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </span>
              {entry.mood && (
                <span className="text-xs text-muted capitalize">{entry.mood}</span>
              )}
            </div>
            <p className="text-ink mb-3 leading-relaxed">{entry.text}</p>
            {entry.reflection && (
              <div className="border-t border-hairline pt-3 mt-3">
                <p className="text-xs text-ember mb-1 flex items-center gap-1">
                  <Sparkles size={12} /> Ember noticed
                </p>
                <p className="text-sm text-muted leading-relaxed">{entry.reflection}</p>
              </div>
            )}
          </div>
        ))}
        {entries.length === 0 && (
          <p className="text-muted text-sm text-center py-10">
            Your first entry will show up here.
          </p>
        )}
      </div>
    </div>
  );
}
