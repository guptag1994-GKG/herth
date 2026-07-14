import { Flame, LayoutGrid, BookOpen, CheckCircle2, MessageCircle, Settings } from 'lucide-react';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'habits', label: 'Habits', icon: CheckCircle2 },
  { id: 'chat', label: 'Ember', icon: MessageCircle }
];

export default function Sidebar({ active, onNavigate, name }) {
  return (
    <aside className="w-full md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-hairline bg-surface/40">
      <div className="flex items-center gap-2 px-5 py-5">
        <Flame className="text-ember" size={22} />
        <span className="font-display text-lg">Hearth</span>
      </div>
      <nav className="flex md:flex-col gap-1 px-2 md:px-3 pb-3 md:pb-0 overflow-x-auto md:overflow-visible">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`focus-ring flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
              active === id
                ? 'bg-ember/15 text-ember'
                : 'text-muted hover:text-ink hover:bg-surface2'
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>
      <div className="hidden md:flex items-center gap-2 px-5 py-4 mt-auto text-xs text-muted absolute bottom-0">
        <Settings size={14} />
        <span>Signed in as {name}</span>
      </div>
    </aside>
  );
}
