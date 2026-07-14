import { useEffect, useRef, useState } from 'react';
import { Send, Flame, Loader2 } from 'lucide-react';
import { sendChat } from '../lib/api.js';

export default function Chat({ profile, messages, onChange }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input.trim() };
    const next = [...messages, userMsg];
    onChange(next);
    setInput('');
    setLoading(true);
    setError(null);
    try {
      const reply = await sendChat(next, profile);
      onChange([...next, { role: 'assistant', content: reply }]);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 flex flex-col h-[calc(100vh-2rem)]">
      <div className="flex items-center gap-2 mb-6">
        <Flame className="text-ember" size={22} />
        <div>
          <h1 className="font-display text-2xl leading-none">Ember</h1>
          <p className="text-xs text-muted">a quiet ear, not a therapist</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        {messages.length === 0 && (
          <div className="bg-surface border border-hairline rounded-2xl p-5 text-muted text-sm">
            Hi {profile.name}. What's on your mind tonight?
          </div>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed text-sm ${
              m.role === 'user'
                ? 'ml-auto bg-ember text-charcoal font-medium'
                : 'bg-surface border border-hairline text-ink'
            }`}
          >
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="bg-surface border border-hairline rounded-2xl px-4 py-3 flex items-center gap-2 text-muted text-sm w-fit">
            <Loader2 size={14} className="animate-spin" /> Ember is thinking…
          </div>
        )}
        {error && <p className="text-sm text-red-400">{error}</p>}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Type freely…"
          className="focus-ring flex-1 bg-surface border border-hairline rounded-xl px-4 py-3 placeholder:text-muted/60"
        />
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="focus-ring bg-ember hover:bg-emberDim disabled:opacity-40 text-charcoal rounded-xl px-4 transition-colors"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
