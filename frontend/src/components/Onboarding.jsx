import { useState } from 'react';
import { Flame } from 'lucide-react';

const FOCUS_OPTIONS = [
  'Slowing down a racing mind',
  'Building steadier habits',
  'Untangling difficult emotions',
  'Setting boundaries without guilt',
  'Getting out of my own way',
  'Feeling less alone in this'
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [focus, setFocus] = useState([]);

  const toggleFocus = (option) => {
    setFocus((prev) =>
      prev.includes(option) ? prev.filter((f) => f !== option) : [...prev, option]
    );
  };

  const finish = () => {
    onComplete({ name: name.trim() || 'friend', focus, startedAt: new Date().toISOString() });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-2 mb-10 justify-center">
          <Flame className="text-ember" size={28} strokeWidth={2} />
          <span className="font-display text-2xl tracking-tight">Hearth</span>
        </div>

        {step === 0 && (
          <div className="animate-[fadeIn_0.4s_ease]">
            <h1 className="font-display text-3xl md:text-4xl leading-tight mb-3">
              A quiet place to sit with yourself.
            </h1>
            <p className="text-muted mb-8 leading-relaxed">
              No streaks to perform, no scores to chase. Just a small, steady practice of noticing
              what's going on inside — a few minutes at a time.
            </p>
            <label className="block text-sm text-muted mb-2">What should we call you?</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="focus-ring w-full bg-surface border border-hairline rounded-xl px-4 py-3 text-ink placeholder:text-muted/60 mb-8"
              onKeyDown={(e) => e.key === 'Enter' && setStep(1)}
            />
            <button
              onClick={() => setStep(1)}
              className="focus-ring w-full bg-ember hover:bg-emberDim transition-colors text-charcoal font-semibold rounded-xl py-3"
            >
              Continue
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="animate-[fadeIn_0.4s_ease]">
            <h2 className="font-display text-2xl md:text-3xl mb-2">
              What's been sitting heavy lately, {name || 'friend'}?
            </h2>
            <p className="text-muted mb-6">Pick as many as fit. This just shapes where we start.</p>
            <div className="grid gap-3 mb-8">
              {FOCUS_OPTIONS.map((option) => {
                const active = focus.includes(option);
                return (
                  <button
                    key={option}
                    onClick={() => toggleFocus(option)}
                    className={`focus-ring text-left rounded-xl px-4 py-3 border transition-colors ${
                      active
                        ? 'border-ember bg-ember/10 text-ink'
                        : 'border-hairline bg-surface text-muted hover:border-muted'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            <button
              onClick={finish}
              className="focus-ring w-full bg-ember hover:bg-emberDim transition-colors text-charcoal font-semibold rounded-xl py-3"
            >
              Enter Hearth
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
