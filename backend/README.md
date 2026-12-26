# VoiceGuard backend

VoiceGuard uses Supabase as its backend:

- **Auth**: Supabase email/password authentication
- **Database**: Supabase PostgreSQL
- **Schema**: `supabase/schema.sql`

## Setup

1. Create a project at [https://supabase.com](https://supabase.com).
2. Copy **Settings → API → Project URL** and **anon public key**.
3. Put those values in:
   - `frontend/.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
   - `backend/.env` as `SUPABASE_URL` and `SUPABASE_ANON_KEY`
4. Open the Supabase **SQL Editor**, paste `supabase/schema.sql`, and run it.
5. In **Authentication → Providers**, keep **Email** enabled.

The frontend talks to Supabase directly with the anon key. Row Level Security in the schema keeps each organization limited to its own data.

## Files

```
backend/
├── .env.example
├── README.md
└── supabase/
    └── schema.sql
```
