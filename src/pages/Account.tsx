import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/authStore'
import { supabaseEnabled } from '../lib/supabase'
import { LogoMark } from '../components/Logo'

export default function Account() {
  const navigate = useNavigate()
  const { email, username, signIn, signUp, signOut, setGuestName } = useAuth()
  const [tab, setTab] = useState<'signin' | 'signup'>('signin')
  const [form, setForm] = useState({ email: '', password: '', username: '' })
  const [guest, setGuest] = useState(username)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const err =
      tab === 'signin'
        ? await signIn(form.email, form.password)
        : await signUp(form.email, form.password, form.username || 'Gaffer')
    setBusy(false)
    if (err) setError(err)
    else if (tab === 'signin') navigate('/play')
    else setError('Check your email to confirm your account, then sign in.')
  }

  /* ---- Supabase not configured: guest name only ---- */
  if (!supabaseEnabled) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="glass rounded-3xl p-8 text-center">
          <LogoMark size={48} />
          <h1 className="mt-4 font-display text-2xl font-bold">Playing as guest</h1>
          <p className="mt-2 text-sm text-ash">
            Accounts turn on automatically once Supabase is connected. For now, pick the name
            that appears on the leaderboard.
          </p>
          <div className="mt-6 text-left">
            <label className="mb-2 block text-xs uppercase tracking-wider text-ash">
              Manager name
            </label>
            <input value={guest} onChange={(e) => setGuest(e.target.value)} className="field" />
          </div>
          <button
            onClick={() => {
              setGuestName(guest)
              navigate('/play')
            }}
            className="btn-primary mt-6 w-full"
          >
            Save & play
          </button>
        </div>
      </div>
    )
  }

  /* ---- Signed in ---- */
  if (email) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="glass rounded-3xl p-8 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-lime/15 text-2xl">
            👤
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold">{username}</h1>
          <p className="mt-1 text-sm text-ash">{email}</p>
          <div className="mt-6 flex flex-col gap-3">
            <button onClick={() => navigate('/play')} className="btn-primary">
              🎲 Play now
            </button>
            <button onClick={() => signOut()} className="btn-ghost">
              Sign out
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ---- Auth form ---- */
  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="text-center">
        <LogoMark size={48} />
        <h1 className="mt-4 font-display text-2xl font-bold">
          {tab === 'signin' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="mt-2 text-sm text-ash">Save your runs and compete on the global board.</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 rounded-full border border-white/10 p-1">
        {(['signin', 'signup'] as const).map((t) => (
          <button
            key={t}
            onClick={() => {
              setTab(t)
              setError(null)
            }}
            className={`rounded-full py-2 text-sm font-medium transition ${
              tab === t ? 'bg-lime text-pitch-950' : 'text-ash hover:text-chalk'
            }`}
          >
            {t === 'signin' ? 'Sign in' : 'Sign up'}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-6 space-y-3">
        {tab === 'signup' && (
          <input
            value={form.username}
            onChange={set('username')}
            className="field"
            placeholder="Manager name"
            maxLength={24}
          />
        )}
        <input
          value={form.email}
          onChange={set('email')}
          type="email"
          required
          className="field"
          placeholder="you@example.com"
        />
        <input
          value={form.password}
          onChange={set('password')}
          type="password"
          required
          minLength={6}
          className="field"
          placeholder="Password"
        />
        {error && (
          <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p>
        )}
        <button disabled={busy} className="btn-primary w-full">
          {busy ? 'Please wait…' : tab === 'signin' ? 'Sign in' : 'Create account'}
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-ash">
        You can also{' '}
        <button
          onClick={() => navigate('/play')}
          className="text-lime underline-offset-2 hover:underline"
        >
          play as a guest
        </button>
        .
      </p>
    </div>
  )
}
