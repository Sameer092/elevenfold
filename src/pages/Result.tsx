import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useGame } from '../store/gameStore'
import { useAuth } from '../store/authStore'
import { outcomeLabel } from '../game/engine'
import { saveRun } from '../lib/leaderboard'
import Pitch from '../components/Pitch'

export default function Result() {
  const navigate = useNavigate()
  const { result, picks, formation, mode, reset } = useGame()
  const { username } = useAuth()
  const [name, setName] = useState(username)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  const xi = useMemo(() => Object.values(picks), [picks])

  useEffect(() => {
    if (!result) navigate('/play', { replace: true })
  }, [result, navigate])

  if (!result) return null

  const champion = result.finished === 'Champions'
  const runnersUp = result.finished === 'Final'

  const handleSave = async () => {
    setSaving(true)
    await saveRun({
      username: name.trim() || 'Guest Gaffer',
      formation: formation.name,
      mode,
      result,
      xi,
    })
    setSaving(false)
    setSaved(true)
  }

  const handlePlayAgain = () => {
    reset()
    navigate('/play')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* verdict */}
      <div className="animate-fade-up text-center">
        <div className="text-6xl">{champion ? '🏆' : runnersUp ? '🥈' : '📋'}</div>
        <h1
          className={`mt-4 font-display text-3xl font-bold sm:text-4xl ${champion ? 'text-lime' : ''}`}
        >
          {outcomeLabel(result.finished)}
        </h1>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <div className="glass rounded-2xl px-5 py-3">
            <div className="text-xs uppercase tracking-wider text-ash">Team rating</div>
            <div className="font-display text-2xl font-bold text-lime">{result.teamRating}</div>
          </div>
          <div className="glass rounded-2xl px-5 py-3">
            <div className="text-xs uppercase tracking-wider text-ash">Chemistry</div>
            <div className="font-display text-2xl font-bold">+{result.chemistry}</div>
          </div>
          <div className="glass rounded-2xl px-5 py-3">
            <div className="text-xs uppercase tracking-wider text-ash">Score</div>
            <div className="font-display text-2xl font-bold text-lime">{result.score}</div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* match log */}
        <div>
          <p className="section-title">Campaign log</p>
          <div className="mt-4 space-y-2.5">
            {result.matches.map((m, i) => (
              <div
                key={i}
                className={`glass flex items-center justify-between rounded-2xl px-4 py-3 ${
                  m.won ? 'border-lime/30' : 'border-rose-400/30'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-ash">{m.stage}</div>
                  <div className="flex items-center gap-2 font-display font-semibold">
                    <span className="truncate">Elevenfold</span>
                    <span className="text-ash">vs</span>
                    <span className="truncate">
                      {m.opponentFlag} {m.opponent}
                    </span>
                  </div>
                </div>
                <div
                  className={`ml-3 shrink-0 rounded-xl px-3 py-1.5 font-display text-lg font-bold ${
                    m.won ? 'bg-lime/15 text-lime' : 'bg-rose-500/15 text-rose-300'
                  }`}
                >
                  {m.scoreFor}–{m.scoreAgainst}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* final XI */}
        <div>
          <p className="section-title">Your final XI</p>
          <div className="mt-4">
            <Pitch formation={formation} picks={picks} showRating />
          </div>
        </div>
      </div>

      {/* save + actions */}
      <div className="glass mt-10 rounded-3xl p-6">
        {saved ? (
          <div className="text-center">
            <p className="font-display text-lg font-semibold text-lime">
              Saved to the leaderboard! 🎉
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link to="/leaderboard" className="btn-primary">
                View leaderboard
              </Link>
              <button onClick={handlePlayAgain} className="btn-ghost">
                Play again
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="w-full sm:max-w-xs">
              <label className="mb-2 block text-xs uppercase tracking-wider text-ash">
                Manager name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={24}
                className="field"
                placeholder="Your name"
              />
            </div>
            <div className="flex w-full gap-3 sm:w-auto">
              <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">
                {saving ? 'Saving…' : '💾 Save score'}
              </button>
              <button onClick={handlePlayAgain} className="btn-ghost flex-1">
                Play again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
