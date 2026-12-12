import type { Player } from '../game/types'

interface Props {
  player: Player
  showRating: boolean
  selectable?: boolean
  disabled?: boolean
  selected?: boolean
  onClick?: () => void
  flag?: string
  compact?: boolean
}

const posColor: Record<Player['pos'], string> = {
  GK: 'from-amber-300 to-amber-500',
  DF: 'from-sky-300 to-sky-500',
  MF: 'from-lime to-lime-deep',
  FW: 'from-rose-300 to-rose-500',
}

export default function PlayerCard({
  player,
  showRating,
  selectable,
  disabled,
  selected,
  onClick,
  flag,
  compact,
}: Props) {
  const Tag = selectable ? 'button' : 'div'
  return (
    <Tag
      onClick={disabled ? undefined : onClick}
      disabled={selectable ? disabled : undefined}
      className={[
        'group relative flex flex-col items-center rounded-2xl border text-center transition-all',
        compact ? 'p-2.5' : 'p-3.5',
        selected
          ? 'border-lime bg-lime/10 shadow-glow'
          : 'border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02]',
        selectable && !disabled
          ? 'cursor-pointer hover:-translate-y-1 hover:border-lime/60 hover:shadow-glow'
          : '',
        disabled ? 'cursor-not-allowed opacity-35' : '',
      ].join(' ')}
    >
      <div className="flex w-full items-center justify-between">
        <span
          className={`rounded-md bg-gradient-to-br px-1.5 py-0.5 font-display text-[10px] font-bold text-pitch-950 ${posColor[player.pos]}`}
        >
          {player.role}
        </span>
        {showRating ? (
          <span className="font-display text-lg font-bold leading-none text-lime">
            {player.rating}
          </span>
        ) : (
          <span className="font-display text-lg font-bold leading-none text-ash">?</span>
        )}
      </div>

      <div className={`flex ${compact ? 'my-2' : 'my-3'} items-center justify-center`}>
        <div
          className={`grid ${compact ? 'h-9 w-9 text-lg' : 'h-12 w-12 text-2xl'} place-items-center rounded-full bg-pitch-900/80 ring-1 ring-white/10`}
        >
          {flag ?? '⚽'}
        </div>
      </div>

      <div className="w-full">
        <p className={`truncate font-display font-semibold ${compact ? 'text-xs' : 'text-sm'}`}>
          {player.name}
        </p>
      </div>
    </Tag>
  )
}
