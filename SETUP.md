# VoiceGuard setup checklist

Work from the repo root. The two folders you need are `frontend/` and `backend/`.

## 0. Create the env files

```bash
npm run setup
```

This installs the frontend and creates:

- `frontend/.env`
- `backend/.env`

## 1. Create a Supabase project

1. Open [https://supabase.com](https://supabase.com) and create a project.
2. Go to **Settings → API**.
3. Copy the **Project URL** and the **anon public key**.

## 2. Add the frontend keys

Open `frontend/.env` and set:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

These are the Vite keys for this app. Restart the frontend after saving them.

Until they are set, VoiceGuard runs in sample-data mode. You can sign in with any email and password to preview the dashboard.

## 3. Add the backend keys

Open `backend/.env` and set the same values:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 4. Create the database tables

1. In Supabase, open **SQL Editor**.
2. Paste the contents of `backend/supabase/schema.sql`.
3. Run the script.

That creates organizations, profiles, agents, customers, calls, analysis, tags, scorecards, metrics, notifications, and integrations, plus row-level security.

## 5. Enable email login

1. In Supabase, open **Authentication → Providers**.
2. Keep **Email** enabled.

## 6. Start the app

```bash
npm run dev:frontend
```

Open [http://localhost:3000](http://localhost:3000).

## What “done” looks like

- `frontend/.env` has real Supabase values
- `backend/supabase/schema.sql` has been run in Supabase
- `http://localhost:3000` shows the VoiceGuard login page
- After sign-in, Dashboard, Calls, Analytics, Team, and Settings all open
