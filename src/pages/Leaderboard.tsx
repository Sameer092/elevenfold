import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { topRuns, type LeaderboardRow } from '../lib/leaderboard'
import { supabaseEnabled } from '../lib/supabase'

const medal = (i: number) => (i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`)

export default function Leaderboard() {
  const [rows, setRows] = useState<LeaderboardRow[] | null>(null)

  useEffect(() => {
    topRuns(50).then(setRows)
  }, [])

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="text-center">
        <p className="section-title">Hall of fame</p>
        <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Leaderboard</h1>
        <p className="mt-3 text-ash">
          {supabaseEnabled
            ? 'The greatest gaffers, ranked by campaign score.'
            : 'Local scores on this device. Connect Supabase to go global.'}
        </p>
      </div>

      <div className="mt-8">
        {rows === null ? (
          <div className="space-y-2.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-2xl bg-white/5" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <div className="glass rounded-3xl p-10 text-center">
            <div className="text-4xl">🏟️</div>
            <p className="mt-4 font-display text-lg font-semibold">No campaigns yet</p>
            <p className="mt-2 text-ash">Be the first to lift the trophy.</p>
            <Link to="/play" className="btn-primary mt-6">
              🎲 Play now
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {rows.map((r, i) => (
              <div
                key={r.id}
                className={`glass flex items-center gap-3 rounded-2xl px-4 py-3 sm:gap-4 ${
                  i < 3 ? 'border-lime/30' : ''
                }`}
              >
                <div className="w-8 shrink-0 text-center font-display text-lg font-bold text-ash">
                  {medal(i)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-display font-semibold">{r.username}</div>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-ash">
                    <span>{r.formation}</span>
                    <span>·</span>
                    <span className="capitalize">{r.mode}</span>
                    <span>·</span>
                    <span>{r.outcome}</span>
                  </div>
                </div>
                <div className="hidden shrink-0 text-right sm:block">
                  <div className="text-[11px] uppercase tracking-wider text-ash">Rating</div>
                  <div className="font-display font-bold">{r.team_rating}</div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[11px] uppercase tracking-wider text-ash">Score</div>
                  <div className="font-display text-xl font-bold text-lime">{r.score}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10 text-center">
        <Link to="/play" className="btn-primary">
          🎲 Beat these scores
        </Link>
      </div>
    </div>
  )
}
