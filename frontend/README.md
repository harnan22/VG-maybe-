# VoiceGuard frontend

React + Vite app for VoiceGuard.

## Setup

From the repo root:

```bash
npm run setup
```

Then add Supabase keys to `frontend/.env`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Run

```bash
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

If the Supabase keys are missing, the app stays in sample-data mode so you can preview the pages.
