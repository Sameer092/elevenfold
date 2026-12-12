import { supabase, supabaseEnabled } from './supabase'
import type { DraftedPick, SimResult } from '../game/types'

export interface LeaderboardRow {
  id: string
  username: string
  formation: string
  mode: string
  team_rating: number
  outcome: string
  score: number
  created_at: string
  xi: DraftedPick[]
}

const LOCAL_KEY = 'elevenfold:leaderboard'

function readLocal(): LeaderboardRow[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? '[]')
  } catch {
    return []
  }
}

function writeLocal(rows: LeaderboardRow[]) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(rows.slice(0, 100)))
}

export async function saveRun(params: {
  username: string
  formation: string
  mode: string
  result: SimResult
  xi: DraftedPick[]
}): Promise<void> {
  const base = {
    username: params.username,
    formation: params.formation,
    mode: params.mode,
    team_rating: params.result.teamRating,
    outcome: params.result.finished,
    score: params.result.score,
    xi: params.xi,
  }

  if (supabaseEnabled && supabase) {
    const { data: userData } = await supabase.auth.getUser()
    const user_id = userData.user?.id ?? null
    const { error } = await supabase.from('runs').insert({ ...base, user_id })
    if (!error) return
    // fall through to local on failure
  }

  const rows = readLocal()
  rows.unshift({
    ...base,
    id: `local-${rows.length}-${base.score}`,
    created_at: new Date(0).toISOString(),
  })
  writeLocal(rows)
}

export async function topRuns(limit = 25): Promise<LeaderboardRow[]> {
  if (supabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('runs')
      .select('id, username, formation, mode, team_rating, outcome, score, created_at, xi')
      .order('score', { ascending: false })
      .limit(limit)
    if (!error && data) return data as LeaderboardRow[]
  }
  return readLocal()
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
