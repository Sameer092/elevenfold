import { create } from 'zustand'
import { supabase, supabaseEnabled } from '../lib/supabase'

interface AuthState {
  ready: boolean
  email: string | null
  username: string
  init: () => Promise<void>
  signIn: (email: string, password: string) => Promise<string | null>
  signUp: (email: string, password: string, username: string) => Promise<string | null>
  signOut: () => Promise<void>
  setGuestName: (name: string) => void
}

const GUEST_KEY = 'elevenfold:guest'

export const useAuth = create<AuthState>((set, get) => ({
  ready: false,
  email: null,
  username: localStorage.getItem(GUEST_KEY) || 'Guest Gaffer',

  init: async () => {
    if (supabaseEnabled && supabase) {
      const { data } = await supabase.auth.getUser()
      const user = data.user
      if (user) {
        set({
          email: user.email ?? null,
          username: (user.user_metadata?.username as string) || user.email || 'Gaffer',
        })
      }
      supabase.auth.onAuthStateChange((_e, session) => {
        const u = session?.user
        set({
          email: u?.email ?? null,
          username: u
            ? (u.user_metadata?.username as string) || u.email || 'Gaffer'
            : get().username,
        })
      })
    }
    set({ ready: true })
  },

  signIn: async (email, password) => {
    if (!supabaseEnabled || !supabase) return 'Auth is not configured.'
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return error?.message ?? null
  },

  signUp: async (email, password, username) => {
    if (!supabaseEnabled || !supabase) return 'Auth is not configured.'
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username } },
    })
    return error?.message ?? null
  },

  signOut: async () => {
    if (supabaseEnabled && supabase) await supabase.auth.signOut()
    set({ email: null })
  },

  setGuestName: (name) => {
    const clean = name.trim().slice(0, 24) || 'Guest Gaffer'
    localStorage.setItem(GUEST_KEY, clean)
    set({ username: clean })
  },
}))
