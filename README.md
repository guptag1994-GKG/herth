# Hearth

A self-discovery companion app in the spirit of Liven — mood check-ins, journaling with
AI reflections, a small habit tracker, and a conversational companion called Ember.

## What's inside

```
hearth/
├── backend/     Express server — proxies chat & reflection requests to the Claude API
└── frontend/    React + Vite + Tailwind app — UI, onboarding, localStorage persistence
```

Your Anthropic API key lives only in the backend `.env` file and is never exposed to
the browser. The frontend never talks to Claude directly.

## Run it locally

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env
# edit .env and paste in your Anthropic API key
npm start
```
Runs on http://localhost:8787

**2. Frontend** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173 and talks to the backend at localhost:8787 by default.

Open the app, go through the short onboarding, and you're in.

## Deploying

**Backend** — deploy `backend/` to any Node host (Render, Railway, Fly.io, a small VPS).
Set the `ANTHROPIC_API_KEY` environment variable there. Do not commit your `.env` file.

**Frontend** — deploy `frontend/` to any static host (Vercel, Netlify, Cloudflare Pages).
Set the environment variable `VITE_API_URL` to your deployed backend's URL before building,
e.g. `VITE_API_URL=https://your-backend.onrender.com npm run build`.

## Installing it on your Android phone

This is a web app, so "installing" it means deploying it to a URL, then adding it to
your home screen as a **PWA** (Progressive Web App) — it already has the manifest,
icons, and service worker needed for that. Once installed it opens full-screen with its
own icon, just like a native app.

**1. Deploy both pieces** (see "Deploying" above) — you need a live URL for each:
- Backend → e.g. Render, Railway, Fly.io
- Frontend → e.g. Vercel, Netlify, Cloudflare Pages (build with `VITE_API_URL` pointed
  at your deployed backend)

**2. On your Android phone**, open the frontend's URL in **Chrome**.

**3. Tap the ⋮ menu (top right) → "Add to Home screen" or "Install app"** — Chrome will
show this automatically since the app has a manifest + service worker. Confirm, and the
Hearth icon appears on your home screen and opens full-screen, no browser bar.

That's it — no Play Store, no APK, no Android Studio needed.

### If you specifically want a real APK / Play Store listing

That requires wrapping the app with a tool like [Capacitor](https://capacitorjs.com) and
building it in Android Studio on your own machine (this sandbox can't run the Android
SDK). Rough path if you want to go that route later:
```bash
npm install @capacitor/core @capacitor/android
npx cap init Hearth com.yourname.hearth
npx cap add android
npm run build && npx cap sync android
npx cap open android   # opens Android Studio to build/sign the APK
```
Worth doing only if you want it in the Play Store or need native device APIs — the PWA
route above gives you a real installed app with far less setup.

## Data & privacy

Journal entries, mood check-ins, and habits are stored in the browser's localStorage —
nothing is synced to a server, so it's private to that browser but also won't follow you
across devices. If you want that later, the natural next step is swapping the `storage.js`
helpers for calls to a real database (e.g. Postgres via a couple of new backend routes).

## Where to go from here

- Add real user accounts + a database if you want cross-device sync
- Add push notifications for daily check-in reminders
- Expand the "Tests" idea from Liven — a short quiz feature that feeds into the AI's context
- Swap the model in `backend/server.js` (`ANTHROPIC_MODEL` env var) if you want to try a
  different Claude model
