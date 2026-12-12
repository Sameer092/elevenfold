import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../store/gameStore'
import { FORMATIONS } from '../game/formations'
import type { Player } from '../game/types'
import PlayerCard from '../components/PlayerCard'
import Pitch from '../components/Pitch'

export default function Play() {
  const navigate = useNavigate()
  const {
    mode,
    formation,
    picks,
    currentSquad,
    turn,
    rerollsLeft,
    setMode,
    setFormationId,
    start,
    reset,
    reroll,
    choose,
    openSlotsFor,
    finish,
  } = useGame()

  const [started, setStarted] = useState(false)
  const [pending, setPending] = useState<Player | null>(null)

  const totalSlots = formation.slots.length
  const complete = started && turn >= totalSlots

  const highlightSlots = useMemo(
    () => (pending ? openSlotsFor(pending) : []),
    [pending, openSlotsFor],
  )

  // reset pending when squad changes
  useEffect(() => setPending(null), [currentSquad, turn])

  const handleStart = () => {
    start()
    setStarted(true)
  }

  const handlePlayerClick = (player: Player) => {
    const slots = openSlotsFor(player)
    if (slots.length === 0) return
    if (slots.length === 1) {
      choose(player, slots[0])
      setPending(null)
    } else {
      setPending((p) => (p?.id === player.id ? null : player))
    }
  }

  const handleSlotClick = (slotId: string) => {
    if (pending) {
      choose(pending, slotId)
      setPending(null)
    }
  }

  const handleSimulate = () => {
    finish()
    navigate('/result')
  }

  const handleQuit = () => {
    reset()
    setStarted(false)
    setPending(null)
  }

  /* ---------------- Setup screen ---------------- */
  if (!started) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="animate-fade-up text-center">
          <p className="section-title">New game</p>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Set up your draft</h1>
          <p className="mt-3 text-ash">Choose how much help you want and how your XI lines up.</p>
        </div>

        <div className="mt-10 space-y-8">
          {/* mode */}
          <div>
            <p className="mb-3 section-title">Game mode</p>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { id: 'classic', title: 'Classic', desc: 'Ratings & positions shown. Draft with full info.', icon: '📊' },
                  { id: 'almanac', title: 'Almanac', desc: 'Ratings hidden. Trust your football memory.', icon: '🧠' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`glass rounded-2xl p-4 text-left transition-all ${
                    mode === m.id ? 'border-lime bg-lime/10 shadow-glow' : 'hover:border-white/25'
                  }`}
                >
                  <div className="text-2xl">{m.icon}</div>
                  <div className="mt-2 font-display font-semibold">{m.title}</div>
                  <div className="mt-1 text-xs text-ash">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* formation */}
          <div>
            <p className="mb-3 section-title">Formation</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FORMATIONS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFormationId(f.id)}
                  className={`glass rounded-2xl py-4 font-display text-lg font-bold transition-all ${
                    formation.id === f.id
                      ? 'border-lime bg-lime/10 text-lime shadow-glow'
                      : 'text-chalk hover:border-white/25'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          <Pitch formation={formation} picks={{}} showRating={false} />

          <button onClick={handleStart} className="btn-primary w-full text-base">
            🎲 Start drafting
          </button>
        </div>
      </div>
    )
  }

  /* ---------------- Complete screen ---------------- */
  if (complete) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <div className="animate-fade-up">
          <div className="text-5xl">✅</div>
          <h1 className="mt-4 font-display text-3xl font-bold">Your XI is set!</h1>
          <p className="mt-3 text-ash">
            Eleven legends, one formation. Time to find out how far they go.
          </p>
        </div>
        <div className="mt-8">
          <Pitch formation={formation} picks={picks} showRating={mode === 'classic'} />
        </div>
        <div className="mt-8 flex flex-col gap-3">
          <button onClick={handleSimulate} className="btn-primary text-base">
            🏆 Kick off the tournament
          </button>
          <button onClick={handleQuit} className="btn-ghost">
            Discard & restart
          </button>
        </div>
      </div>
    )
  }

  /* ---------------- Draft screen ---------------- */
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* progress */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="section-title">
            Pick {Math.min(turn + 1, totalSlots)} of {totalSlots}
          </p>
          <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-white/10 sm:w-64">
            <div
              className="h-full rounded-full bg-lime transition-all duration-500"
              style={{ width: `${(turn / totalSlots) * 100}%` }}
            />
          </div>
        </div>
        <button onClick={handleQuit} className="text-sm text-ash hover:text-chalk">
          Quit
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* draw + choices */}
        <div className="order-2 lg:order-1">
          {currentSquad && (
            <div className="animate-fade-up">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{currentSquad.flag}</span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-ash">Your draw</p>
                    <h2 className="font-display text-xl font-bold">
                      {currentSquad.nation} {currentSquad.year}
                    </h2>
                  </div>
                </div>
                <button
                  onClick={reroll}
                  disabled={rerollsLeft <= 0}
                  className="btn-ghost px-4 py-2 text-sm"
                >
                  🎲 Reroll ({rerollsLeft})
                </button>
              </div>

              <p className="mb-3 text-sm text-ash">
                {pending
                  ? 'Now tap a glowing slot on the pitch to place your pick.'
                  : 'Pick one player to add to your XI. Greyed-out players don’t fit an open slot.'}
              </p>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {currentSquad.players.map((p) => {
                  const fits = openSlotsFor(p).length > 0
                  return (
                    <PlayerCard
                      key={p.id}
                      player={p}
                      flag={currentSquad.flag}
                      showRating={mode === 'classic'}
                      selectable
                      compact
                      disabled={!fits}
                      selected={pending?.id === p.id}
                      onClick={() => handlePlayerClick(p)}
                    />
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* pitch */}
        <div className="order-1 lg:order-2 lg:sticky lg:top-20 lg:self-start">
          <Pitch
            formation={formation}
            picks={picks}
            showRating={mode === 'classic'}
            highlightSlots={highlightSlots}
            onSlotClick={handleSlotClick}
          />
        </div>
      </div>
    </div>
  )
}
