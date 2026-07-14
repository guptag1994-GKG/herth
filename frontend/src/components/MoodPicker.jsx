const MOODS = [
  { key: 'heavy', label: 'Heavy', color: '#6B7A99' },
  { key: 'flat', label: 'Flat', color: '#8B93A0' },
  { key: 'restless', label: 'Restless', color: '#C97B63' },
  { key: 'steady', label: 'Steady', color: '#7A9B76' },
  { key: 'bright', label: 'Bright', color: '#E8935C' }
];

export default function MoodPicker({ value, onChange }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {MOODS.map((m) => (
        <button
          key={m.key}
          onClick={() => onChange(m.key)}
          className={`focus-ring px-3 py-1.5 rounded-full text-sm border transition-all ${
            value === m.key ? 'border-transparent text-charcoal font-medium' : 'border-hairline text-muted hover:text-ink'
          }`}
          style={value === m.key ? { backgroundColor: m.color } : {}}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

export { MOODS };
