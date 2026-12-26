# VoiceGuard

**Customer Service Quality Analytics Through Voice Analysis**

VoiceGuard helps small businesses track and improve customer service quality by analyzing voice interactions. Get actionable insights from every call with AI-powered sentiment analysis, quality scoring, and performance metrics.

## Features

- **Call Recording & Analysis** - Automatically analyze customer service calls
- **Quality Scoring** - Track call quality with customizable scorecards
- **Sentiment Analysis** - Understand customer emotions in real-time
- **Performance Analytics** - Monitor team and individual agent metrics
- **Team Management** - Manage agents and track their performance
- **Smart Alerts** - Get notified about quality issues instantly
- **Integrations** - Connect with Slack, Salesforce, Zendesk, and more

## Tech Stack

- **Frontend**: React 18 + Vite
- **Authentication**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **Styling**: Custom CSS with CSS Variables
- **Icons**: Lucide React
- **Routing**: React Router v6

## Project layout

```
frontend/     VoiceGuard web app
backend/      Supabase schema and backend setup
unused/       Older recovered Clerk/Nest starters
SETUP.md      Step-by-step configuration checklist
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A [Supabase](https://supabase.com) account

### 1. Install and create env files

```bash
npm run setup
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Settings → API** and copy your:
   - Project URL
   - `anon` public key
3. Put those values in `frontend/.env`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Until those keys are added, the app runs in sample-data mode so you can preview the UI.

### 3. Set Up the Database

1. Go to the **SQL Editor** in your Supabase dashboard
2. Copy the contents of `backend/supabase/schema.sql`
3. Paste and run the SQL to create all tables, indexes, and policies

### 4. Configure Authentication

1. In Supabase, go to **Authentication → Providers**
2. Make sure **Email** provider is enabled

### 5. Start Development Server

```bash
npm run dev:frontend
```

The app will open at [http://localhost:3000](http://localhost:3000)

Full setup steps are in [SETUP.md](./SETUP.md).

## Available Scripts

```bash
npm run setup
npm run dev:frontend
npm run build:frontend
```

## Environment Variables

| Variable | Where | Description |
|----------|-------|-------------|
| `VITE_SUPABASE_URL` | `frontend/.env` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | `frontend/.env` | Your Supabase anonymous/public key |
| `SUPABASE_URL` | `backend/.env` | Same project URL, kept with backend setup files |
| `SUPABASE_ANON_KEY` | `backend/.env` | Same anon key, kept with backend setup files |

## License

MIT License
