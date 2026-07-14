import { Flame } from 'lucide-react';

// The glow intensity and size scale with the streak length — a small piece of
// visual feedback that mirrors the app's own metaphor (a fire you keep tending).
export default function EmberStreak({ streak }) {
  const intensity = Math.min(streak / 14, 1); // maxes out visually around 2 weeks
  const size = 20 + intensity * 10;
  const glow = 0.25 + intensity * 0.5;

  return (
    <div className="flex items-center gap-2">
      <div
        className="rounded-full flex items-center justify-center transition-all duration-500"
        style={{
          boxShadow: `0 0 ${12 + intensity * 20}px ${2 + intensity * 4}px rgba(232, 147, 92, ${glow})`
        }}
      >
        <Flame size={size} className="text-ember transition-all duration-500" strokeWidth={2} />
      </div>
      <div className="leading-tight">
        <div className="font-display text-lg">{streak}</div>
        <div className="text-xs text-muted">day{streak === 1 ? '' : 's'} tending the fire</div>
      </div>
    </div>
  );
}
