import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const hasValidSupabaseUrl = /^https?:\/\//.test(supabaseUrl || '')

export const isSupabaseConfigured = Boolean(
  hasValidSupabaseUrl &&
    supabaseAnonKey &&
    supabaseAnonKey !== 'your_supabase_anon_key',
)

if (!isSupabaseConfigured) {
  console.warn(
    'Missing Supabase environment variables. VoiceGuard is running in sample-data mode. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to frontend/.env to use live auth and data.',
  )
}

export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : 'https://placeholder.supabase.co',
  isSupabaseConfigured ? supabaseAnonKey : 'placeholder-key',
)
