const KEYS = {
  profile: 'hearth:profile',
  entries: 'hearth:entries',
  habits: 'hearth:habits',
  chat: 'hearth:chat'
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const store = {
  getProfile: () => read(KEYS.profile, null),
  setProfile: (profile) => write(KEYS.profile, profile),

  getEntries: () => read(KEYS.entries, []),
  addEntry: (entry) => {
    const entries = read(KEYS.entries, []);
    entries.unshift(entry);
    write(KEYS.entries, entries);
    return entries;
  },

  getHabits: () => read(KEYS.habits, []),
  setHabits: (habits) => write(KEYS.habits, habits),

  getChat: () => read(KEYS.chat, []),
  setChat: (messages) => write(KEYS.chat, messages),

  clearAll: () => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  }
};

// Returns count of consecutive days (including today if present) with at least
// one journal entry or completed habit — powers the ember streak indicator.
export function computeStreak(entries, habits) {
  const days = new Set();
  entries.forEach((e) => days.add(e.date));
  habits.forEach((h) => (h.completedDates || []).forEach((d) => days.add(d)));

  let streak = 0;
  const cursor = new Date();
  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    if (days.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}
