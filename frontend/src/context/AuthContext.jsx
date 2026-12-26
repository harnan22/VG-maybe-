import { createContext, useContext, useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const AuthContext = createContext({})
const DEMO_STORAGE_KEY = 'voiceguard-demo-user'

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

const readDemoUser = () => {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const writeDemoUser = (user) => {
  if (user) {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(DEMO_STORAGE_KEY)
  }
}

const makeDemoUser = (email, metadata = {}) => ({
  id: 'demo-user',
  email,
  user_metadata: {
    full_name: metadata.full_name || email.split('@')[0],
    company: metadata.company || 'Sample Company',
  },
})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      const demoUser = readDemoUser()
      setUser(demoUser)
      setSession(demoUser ? { user: demoUser } : null)
      setLoading(false)
      return undefined
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email, password, metadata = {}) => {
    if (!isSupabaseConfigured) {
      const demoUser = makeDemoUser(email, metadata)
      writeDemoUser(demoUser)
      setUser(demoUser)
      setSession({ user: demoUser })
      return { data: { user: demoUser }, error: null }
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
      },
    })
    return { data, error }
  }

  const signIn = async (email, password) => {
    if (!isSupabaseConfigured) {
      if (!email || !password) {
        return { data: null, error: { message: 'Email and password are required' } }
      }
      const demoUser = makeDemoUser(email)
      writeDemoUser(demoUser)
      setUser(demoUser)
      setSession({ user: demoUser })
      return { data: { user: demoUser }, error: null }
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  }

  const signOut = async () => {
    if (!isSupabaseConfigured) {
      writeDemoUser(null)
      setUser(null)
      setSession(null)
      return { error: null }
    }

    const { error } = await supabase.auth.signOut()
    return { error }
  }

  const resetPassword = async (email) => {
    if (!isSupabaseConfigured) {
      return { data: { email }, error: null }
    }

    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    return { data, error }
  }

  const updatePassword = async (newPassword) => {
    if (!isSupabaseConfigured) {
      return { data: { user }, error: null }
    }

    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    })
    return { data, error }
  }

  const value = {
    user,
    session,
    loading,
    isSampleMode: !isSupabaseConfigured,
    signUp,
    signIn,
    signOut,
    resetPassword,
    updatePassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
