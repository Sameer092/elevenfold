import type { DraftedPick, MatchResult, SimResult, Squad, Stage } from './types'
import { SQUADS } from './squads'

const OPPONENTS: { name: string; flag: string; rating: number }[] = [
  { name: 'Brazil', flag: '🇧🇷', rating: 88 },
  { name: 'Germany', flag: '🇩🇪', rating: 86 },
  { name: 'Argentina', flag: '🇦🇷', rating: 87 },
  { name: 'France', flag: '🇫🇷', rating: 87 },
  { name: 'Spain', flag: '🇪🇸', rating: 85 },
  { name: 'Italy', flag: '🇮🇹', rating: 84 },
  { name: 'Netherlands', flag: '🇳🇱', rating: 83 },
  { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', rating: 83 },
  { name: 'Uruguay', flag: '🇺🇾', rating: 80 },
  { name: 'Croatia', flag: '🇭🇷', rating: 81 },
  { name: 'Belgium', flag: '🇧🇪', rating: 82 },
  { name: 'Portugal', flag: '🇵🇹', rating: 84 },
]

export const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

/** Roll a random squad for the current draw. */
export const rollSquad = (pool: Squad[] = SQUADS): Squad => pick(pool)

const KNOCKOUT: Stage[] = ['Round of 16', 'Quarter-final', 'Semi-final', 'Final']

/** Chemistry bonus: reward XIs built from fewer, tighter squad/nation sources. */
export function chemistry(picks: DraftedPick[]): number {
  if (picks.length === 0) return 0
  const bySquad = new Map<string, number>()
  const byNation = new Map<string, number>()
  for (const p of picks) {
    bySquad.set(p.squadId, (bySquad.get(p.squadId) ?? 0) + 1)
    const nation = p.squadLabel.replace(/\s+\d{4}$/, '')
    byNation.set(nation, (byNation.get(nation) ?? 0) + 1)
  }
  let bonus = 0
  for (const n of bySquad.values()) if (n >= 2) bonus += (n - 1) * 1.4
  for (const n of byNation.values()) if (n >= 3) bonus += (n - 2) * 0.8
  return Math.min(12, Math.round(bonus * 10) / 10)
}

export function teamRating(picks: DraftedPick[]): number {
  if (picks.length === 0) return 0
  const avg = picks.reduce((s, p) => s + p.player.rating, 0) / picks.length
  return Math.round((avg + chemistry(picks)) * 10) / 10
}

function playMatch(
  strength: number,
  stage: Stage,
  opp: { name: string; flag: string; rating: number },
  allowDraw: boolean,
): MatchResult {
  // Expected goals scale with relative strength.
  const diff = strength - opp.rating
  const forXG = Math.max(0.2, 1.3 + diff * 0.06 + (Math.random() - 0.5))
  const agXG = Math.max(0.2, 1.3 - diff * 0.06 + (Math.random() - 0.5))
  let scoreFor = poisson(forXG)
  let scoreAgainst = poisson(agXG)

  if (!allowDraw && scoreFor === scoreAgainst) {
    // penalties / extra time — edge to the stronger side
    const edge = 0.5 + diff * 0.02
    if (Math.random() < edge) scoreFor += 1
    else scoreAgainst += 1
  }
  return {
    stage,
    opponent: opp.name,
    opponentFlag: opp.flag,
    scoreFor,
    scoreAgainst,
    won: scoreFor > scoreAgainst,
  }
}

function poisson(lambda: number): number {
  const L = Math.exp(-lambda)
  let k = 0
  let p = 1
  do {
    k++
    p *= Math.random()
  } while (p > L)
  return Math.min(6, k - 1)
}

export function simulate(picks: DraftedPick[]): SimResult {
  const strength = teamRating(picks)
  const matches: MatchResult[] = []
  const usedOpp = new Set<string>()
  const nextOpp = () => {
    let o = pick(OPPONENTS)
    let guard = 0
    while (usedOpp.has(o.name) && guard++ < 20) o = pick(OPPONENTS)
    usedOpp.add(o.name)
    return o
  }

  // Group stage: 3 matches, draws allowed.
  let groupPoints = 0
  for (let i = 0; i < 3; i++) {
    const m = playMatch(strength, 'Group Stage', nextOpp(), true)
    matches.push(m)
    if (m.scoreFor > m.scoreAgainst) groupPoints += 3
    else if (m.scoreFor === m.scoreAgainst) groupPoints += 1
  }

  let finished: Stage = 'Group Stage'
  // Need to survive the group (>= 4 pts is a safe qualification heuristic).
  if (groupPoints >= 4) {
    for (const stage of KNOCKOUT) {
      const m = playMatch(strength, stage, nextOpp(), false)
      matches.push(m)
      if (!m.won) {
        finished = stage
        break
      }
      finished = stage === 'Final' ? 'Champions' : stage
    }
  }

  const stageScore: Record<Stage, number> = {
    'Group Stage': 0,
    'Round of 16': 40,
    'Quarter-final': 90,
    'Semi-final': 150,
    Final: 220,
    Champions: 320,
  }
  const chem = chemistry(picks)
  const score = Math.round(strength * 10 + stageScore[finished] + chem * 5)

  return { matches, finished, teamRating: strength, chemistry: chem, score }
}

export const outcomeLabel = (s: Stage): string =>
  ({
    'Group Stage': 'Eliminated in the Group Stage',
    'Round of 16': 'Knocked out in the Round of 16',
    'Quarter-final': 'Reached the Quarter-finals',
    'Semi-final': 'Reached the Semi-finals',
    Final: 'Runners-up 🥈',
    Champions: 'World Champions 🏆',
  })[s]
