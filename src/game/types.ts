export type PosGroup = 'GK' | 'DF' | 'MF' | 'FW'

export interface Player {
  id: string
  name: string
  pos: PosGroup
  role: string // display role e.g. "CB", "AM", "ST"
  rating: number // 70-99
}

export interface Squad {
  id: string
  nation: string
  year: number
  flag: string // emoji
  accent: string // hex for card tint
  players: Player[]
}

export interface FormationSlot {
  id: string
  pos: PosGroup
  role: string // display label e.g. "LB"
  // relative position on pitch, 0..100
  x: number
  y: number
}

export interface Formation {
  id: string
  name: string // "4-3-3"
  slots: FormationSlot[]
}

export type GameMode = 'classic' | 'almanac'

export interface DraftedPick {
  slotId: string
  player: Player
  squadId: string
  squadLabel: string // "Brazil 1970"
  flag: string
}

export type Stage =
  | 'Group Stage'
  | 'Round of 16'
  | 'Quarter-final'
  | 'Semi-final'
  | 'Final'
  | 'Champions'

export interface MatchResult {
  stage: Stage
  opponent: string
  opponentFlag: string
  scoreFor: number
  scoreAgainst: number
  won: boolean
}

export interface SimResult {
  matches: MatchResult[]
  finished: Stage // furthest stage reached / outcome
  teamRating: number
  chemistry: number
  score: number // leaderboard score
}
