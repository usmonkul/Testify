import { Link, NavLink } from 'react-router-dom'
import { FaBolt } from 'react-icons/fa6'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../auth/AuthProvider'

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-sm px-3 py-2 rounded-md transition ${
          isActive
            ? 'bg-white/10 text-white'
            : 'text-white/70 hover:text-white hover:bg-white/5'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export default function Navbar() {
  const { user } = useAuth()

  async function signOut() {
    if (!supabase) return
    await supabase.auth.signOut()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/60 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight text-white">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-sky-400 shadow-sm">
            <FaBolt className="text-white" />
          </span>
          <span>Testify</span>
        </Link>

        <nav className="flex items-center gap-1">
          <NavItem to="/">Home</NavItem>
          {user ? <NavItem to="/tests">Tests</NavItem> : null}
          {user ? <NavItem to="/reports">Reports</NavItem> : null}
          {!user ? (
            <Link
              to="/auth"
              className="ml-2 inline-flex items-center justify-center rounded-md bg-white px-3 py-2 text-sm font-medium text-neutral-950 hover:bg-white/90 transition"
            >
              Sign in
            </Link>
          ) : null}
          {user ? (
            <button
              onClick={signOut}
              className="ml-2 text-sm px-3 py-2 rounded-md text-white/80 hover:text-white hover:bg-white/10 transition"
              type="button"
            >
              Sign out
            </button>
          ) : null}
        </nav>
      </div>
    </header>
  )
}
