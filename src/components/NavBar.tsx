import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import { useAuth } from '../store/authStore'
import { supabaseEnabled } from '../lib/supabase'

const links = [
  { to: '/play', label: 'Play' },
  { to: '/leaderboard', label: 'Leaderboard' },
]

export default function NavBar() {
  const { email, username, signOut } = useAuth()

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-pitch-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="shrink-0">
          <Logo size={34} wordmarkClassName="hidden sm:inline" />
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
                  isActive ? 'bg-white/10 text-lime' : 'text-ash hover:text-chalk'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          {supabaseEnabled && email ? (
            <button
              onClick={signOut}
              className="ml-1 hidden rounded-full border border-white/15 px-4 py-2 text-sm text-ash hover:text-chalk sm:block"
            >
              Sign out
            </button>
          ) : supabaseEnabled ? (
            <Link to="/account" className="btn-primary ml-1 px-4 py-2 text-sm">
              Sign in
            </Link>
          ) : (
            <span className="ml-2 hidden max-w-[120px] truncate text-sm text-ash sm:inline">
              {username}
            </span>
          )}
        </nav>
      </div>
    </header>
  )
}
