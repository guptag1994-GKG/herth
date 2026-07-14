const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8787';

export async function sendChat(messages, profile) {
  const res = await fetch(`${BASE_URL}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ messages, profile })
  });
  if (!res.ok) throw new Error('Ember is having trouble responding right now.');
  const data = await res.json();
  return data.reply;
}

export async function reflectOnEntry(entry, mood) {
  const res = await fetch(`${BASE_URL}/api/reflect`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ entry, mood })
  });
  if (!res.ok) throw new Error('Could not generate a reflection right now.');
  const data = await res.json();
  return data.reflection;
}
