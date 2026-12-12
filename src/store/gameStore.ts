import { create } from 'zustand'
import type {
  DraftedPick,
  Formation,
  GameMode,
  Player,
  SimResult,
  Squad,
} from '../game/types'
import { getFormation } from '../game/formations'
import { rollSquad, simulate } from '../game/engine'

const MAX_REROLLS = 3

interface GameState {
  mode: GameMode
  formation: Formation
  picks: Record<string, DraftedPick> // slotId -> pick
  currentSquad: Squad | null
  turn: number // 0..11
  rerollsLeft: number
  result: SimResult | null

  setMode: (m: GameMode) => void
  setFormationId: (id: string) => void
  start: () => void
  reset: () => void
  roll: () => void
  reroll: () => void
  choose: (player: Player, slotId: string) => void
  openSlotsFor: (player: Player) => string[]
  finish: () => void
}

export const useGame = create<GameState>((set, get) => ({
  mode: 'classic',
  formation: getFormation('433'),
  picks: {},
  currentSquad: null,
  turn: 0,
  rerollsLeft: MAX_REROLLS,
  result: null,

  setMode: (mode) => set({ mode }),
  setFormationId: (id) => set({ formation: getFormation(id) }),

  start: () => {
    set({
      picks: {},
      turn: 0,
      rerollsLeft: MAX_REROLLS,
      result: null,
      currentSquad: rollSquad(),
    })
  },

  reset: () =>
    set({
      picks: {},
      turn: 0,
      rerollsLeft: MAX_REROLLS,
      result: null,
      currentSquad: null,
    }),

  roll: () => set({ currentSquad: rollSquad() }),

  reroll: () => {
    const { rerollsLeft } = get()
    if (rerollsLeft <= 0) return
    set({ rerollsLeft: rerollsLeft - 1, currentSquad: rollSquad() })
  },

  openSlotsFor: (player) => {
    const { formation, picks } = get()
    return formation.slots
      .filter((s) => !picks[s.id] && s.pos === player.pos)
      .map((s) => s.id)
  },

  choose: (player, slotId) => {
    const { picks, currentSquad, formation, turn } = get()
    if (!currentSquad || picks[slotId]) return
    const slot = formation.slots.find((s) => s.id === slotId)
    if (!slot || slot.pos !== player.pos) return

    const nextPicks: Record<string, DraftedPick> = {
      ...picks,
      [slotId]: {
        slotId,
        player,
        squadId: currentSquad.id,
        squadLabel: `${currentSquad.nation} ${currentSquad.year}`,
        flag: currentSquad.flag,
      },
    }
    const nextTurn = turn + 1
    const done = nextTurn >= formation.slots.length
    set({
      picks: nextPicks,
      turn: nextTurn,
      currentSquad: done ? null : rollSquad(),
    })
  },

  finish: () => {
    const picks = Object.values(get().picks)
    set({ result: simulate(picks) })
  },
}))
