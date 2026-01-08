import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaArrowRight, FaBolt, FaGoogle, FaLock } from 'react-icons/fa6'
import Container from '../components/Container'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../auth/AuthProvider'

export default function AuthPage() {
  const { user, isSupabaseConfigured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = useMemo(() => location.state?.from ?? '/tests', [location.state])

  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (user) navigate(from, { replace: true })
  }, [user, from, navigate])

  async function onEmailSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!isSupabaseConfigured) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
      return
    }

    if (!supabase) {
      setError('Supabase client is not available. Check your environment variables.')
      return
    }

    if (!email || !password) {
      setError('Please enter email and password.')
      return
    }

    setLoading(true)
    try {
      if (mode === 'signup') {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        })
        if (signUpError) throw signUpError
        setMessage('Account created. Check your email to confirm (if enabled), then sign in.')
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (signInError) throw signInError
        navigate(from, { replace: true })
      }
    } catch (err) {
      setError(err?.message ?? 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  async function onGoogle() {
    setError('')
    setMessage('')

    if (!isSupabaseConfigured) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
      return
    }

    if (!supabase) {
      setError('Supabase client is not available. Check your environment variables.')
      return
    }

    setLoading(true)
    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      })
      if (oauthError) throw oauthError
    } catch (err) {
      setError(err?.message ?? 'Google sign-in failed.')
      setLoading(false)
    }
  }

  return (
    <div className="py-14">
      <Container>
        <div className="max-w-md mx-auto rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-sky-400 shadow-sm">
              <FaBolt className="text-white" />
            </span>
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              {mode === 'signup' ? 'Create your account' : 'Welcome back'}
            </h1>
          </div>
          <p className="mt-3 text-sm text-white/70">
            Sign in to take the English level tests.
          </p>

          {!isSupabaseConfigured ? (
            <div className="mt-5 rounded-lg border border-amber-300/20 bg-amber-400/10 p-3 text-sm text-amber-200">
              Supabase is not configured yet.
              <div className="mt-1 text-xs text-amber-200/80">
                Create a <code className="font-mono">.env</code> file with
                <code className="font-mono"> VITE_SUPABASE_URL</code> and
                <code className="font-mono"> VITE_SUPABASE_ANON_KEY</code>.
              </div>
            </div>
          ) : null}

          <button
            type="button"
            onClick={onGoogle}
            disabled={loading}
            className="mt-6 w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            <FaGoogle className="text-white/80" />
            Continue with Google
          </button>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <div className="text-xs text-white/50">or</div>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <form onSubmit={onEmailSubmit} className="mt-6 space-y-3">
            <div>
              <label className="block text-xs font-medium text-white/70">
                Email
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="mt-1 w-full rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/30"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white/70">
                Password
              </label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="mt-1 w-full rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/30"
                placeholder="••••••••"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              />
            </div>

            {error ? (
              <div className="rounded-lg border border-red-300/20 bg-red-500/10 p-3 text-sm text-red-200">
                {error}
              </div>
            ) : null}

            {message ? (
              <div className="rounded-lg border border-emerald-300/20 bg-emerald-500/10 p-3 text-sm text-emerald-200">
                {message}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-white/90 transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
            >
              <FaLock />
              {mode === 'signup' ? 'Sign up' : 'Sign in'}
              <FaArrowRight />
            </button>
          </form>

          <div className="mt-4 text-sm text-white/70">
            {mode === 'signup' ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              className="font-semibold text-white hover:underline"
              onClick={() => {
                setError('')
                setMessage('')
                setMode(mode === 'signup' ? 'signin' : 'signup')
              }}
            >
              {mode === 'signup' ? 'Sign in' : 'Sign up'}
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}
