import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    async function init() {
      if (!isSupabaseConfigured) {
        if (!mounted) return
        setSession(null)
        setUser(null)
        setLoading(false)
        return
      }

      if (!supabase) {
        if (!mounted) return
        setSession(null)
        setUser(null)
        setLoading(false)
        return
      }

      const { data } = await supabase.auth.getSession()
      if (!mounted) return

      setSession(data.session ?? null)
      setUser(data.session?.user ?? null)
      setLoading(false)

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        setSession(nextSession ?? null)
        setUser(nextSession?.user ?? null)
      })

      return () => subscription.unsubscribe()
    }

    const cleanupPromise = init()

    return () => {
      mounted = false
      Promise.resolve(cleanupPromise).then((cleanup) => {
        if (typeof cleanup === 'function') cleanup()
      })
    }
  }, [])

  const value = useMemo(
    () => ({ session, user, loading, isSupabaseConfigured }),
    [session, user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
