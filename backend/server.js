import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const PORT = process.env.PORT || 8787;
const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6';

if (!API_KEY) {
  console.warn('[hearth] WARNING: ANTHROPIC_API_KEY is not set. Chat and reflections will fail until you add it to backend/.env');
}

async function callClaude({ system, messages, max_tokens = 600 }) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({ model: MODEL, max_tokens, system, messages })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Claude API error ${res.status}: ${errText}`);
  }
  const data = await res.json();
  const text = data.content
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('\n');
  return text;
}

// Companion chat — a warm, non-clinical conversational check-in
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, profile } = req.body;
    const system = `You are Ember, a warm, grounded self-reflection companion inside the Hearth app.
You are not a therapist and never diagnose. You listen, reflect back what you hear in plain language,
ask at most one gentle question at a time, and help the person notice patterns in their own thoughts and habits.
Keep replies short (2-5 sentences), conversational, and free of clinical jargon or numbered lists unless asked.
${profile ? `What the person shared about themselves during onboarding: ${JSON.stringify(profile)}` : ''}`;

    const text = await callClaude({ system, messages, max_tokens: 400 });
    res.json({ reply: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'chat_failed', message: err.message });
  }
});

// Journal reflection — summarize an entry and suggest one small next step
app.post('/api/reflect', async (req, res) => {
  try {
    const { entry, mood } = req.body;
    const system = `You are Ember, the reflection engine inside the Hearth journaling app.
Given a raw journal entry and an optional mood label, respond with a short, warm reflection:
1) One sentence naming the core feeling or pattern you notice, in plain language, no diagnosis.
2) One small, concrete, doable action or reframe for today.
Total under 60 words. No preamble, no headers, just the reflection as flowing text.`;

    const text = await callClaude({
      system,
      messages: [
        { role: 'user', content: `Mood: ${mood || 'unspecified'}\n\nEntry: ${entry}` }
      ],
      max_tokens: 200
    });
    res.json({ reflection: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'reflect_failed', message: err.message });
  }
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`[hearth] backend running on http://localhost:${PORT}`);
});
