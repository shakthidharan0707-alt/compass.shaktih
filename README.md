# Compass — AI-Driven Scheme Matching for Marginalized Entrepreneurs

SIH 2026 prototype for Problem Statement 26092. A no-backend React app that recommends
concessional credit/education schemes for SC beneficiaries, calculates EMI, routes
applications to channel partners, and gives officers a policy simulator plus an
impact dashboard — all running client-side with static mock data.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite — leave the defaults:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. No environment variables needed — everything runs in the browser.

## Notes

- No backend, database, or API keys required — all data (schemes, partners, cities)
  is static mock data in `src/App.jsx`.
- State (routed applications, simulator, language) resets on page refresh — this is
  a hackathon prototype, not a production system.
