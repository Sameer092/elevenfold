import type { DraftedPick, Formation } from '../game/types'

interface Props {
  formation: Formation
  picks: Record<string, DraftedPick>
  highlightSlots?: string[]
  showRating?: boolean
  onSlotClick?: (slotId: string) => void
}

export default function Pitch({
  formation,
  picks,
  highlightSlots = [],
  showRating = true,
  onSlotClick,
}: Props) {
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl border border-lime/15 bg-gradient-to-b from-pitch-800 to-pitch-900 shadow-card">
      {/* pitch markings */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        {/* stripes */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`absolute inset-x-0 ${i % 2 ? 'bg-white/[0.03]' : ''}`}
            style={{ top: `${(i / 6) * 100}%`, height: `${100 / 6}%` }}
          />
        ))}
        <div className="absolute inset-4 rounded-2xl border border-white/20" />
        <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/20" />
        {/* penalty boxes */}
        <div className="absolute left-1/2 top-4 h-14 w-40 -translate-x-1/2 rounded-b-xl border border-t-0 border-white/20" />
        <div className="absolute bottom-4 left-1/2 h-14 w-40 -translate-x-1/2 rounded-t-xl border border-b-0 border-white/20" />
      </div>

      {formation.slots.map((slot) => {
        const pick = picks[slot.id]
        const highlighted = highlightSlots.includes(slot.id)
        return (
          <button
            key={slot.id}
            disabled={!onSlotClick || !highlighted}
            onClick={() => onSlotClick?.(slot.id)}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: `${slot.x}%`, top: `${100 - slot.y}%` }}
          >
            <div
              className={[
                'grid h-11 w-11 place-items-center rounded-full text-center font-display text-xs font-bold transition-all sm:h-12 sm:w-12',
                pick
                  ? 'bg-lime text-pitch-950 shadow-glow'
                  : highlighted
                    ? 'animate-pulse-glow border-2 border-dashed border-lime bg-lime/10 text-lime'
                    : 'border border-white/25 bg-pitch-950/60 text-ash',
              ].join(' ')}
            >
              {pick ? (
                showRating ? (
                  pick.player.rating
                ) : (
                  <span className="text-base">{pick.flag}</span>
                )
              ) : (
                slot.role
              )}
            </div>
            <span
              className={`mt-1 max-w-[68px] truncate text-[10px] font-medium ${pick ? 'text-chalk' : 'text-ash/70'}`}
            >
              {pick ? pick.player.name : slot.role}
            </span>
          </button>
        )
      })}
    </div>
  )
}
