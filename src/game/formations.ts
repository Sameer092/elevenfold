import type { Formation } from './types'

// x: 0 (left) .. 100 (right); y: 0 (own goal / GK) .. 100 (attack)
export const FORMATIONS: Formation[] = [
  {
    id: '433',
    name: '4-3-3',
    slots: [
      { id: 'gk', pos: 'GK', role: 'GK', x: 50, y: 6 },
      { id: 'lb', pos: 'DF', role: 'LB', x: 12, y: 28 },
      { id: 'lcb', pos: 'DF', role: 'CB', x: 37, y: 22 },
      { id: 'rcb', pos: 'DF', role: 'CB', x: 63, y: 22 },
      { id: 'rb', pos: 'DF', role: 'RB', x: 88, y: 28 },
      { id: 'cm1', pos: 'MF', role: 'CM', x: 30, y: 52 },
      { id: 'cm2', pos: 'MF', role: 'CM', x: 50, y: 46 },
      { id: 'cm3', pos: 'MF', role: 'CM', x: 70, y: 52 },
      { id: 'lw', pos: 'FW', role: 'LW', x: 18, y: 80 },
      { id: 'st', pos: 'FW', role: 'ST', x: 50, y: 86 },
      { id: 'rw', pos: 'FW', role: 'RW', x: 82, y: 80 },
    ],
  },
  {
    id: '442',
    name: '4-4-2',
    slots: [
      { id: 'gk', pos: 'GK', role: 'GK', x: 50, y: 6 },
      { id: 'lb', pos: 'DF', role: 'LB', x: 12, y: 28 },
      { id: 'lcb', pos: 'DF', role: 'CB', x: 37, y: 22 },
      { id: 'rcb', pos: 'DF', role: 'CB', x: 63, y: 22 },
      { id: 'rb', pos: 'DF', role: 'RB', x: 88, y: 28 },
      { id: 'lm', pos: 'MF', role: 'LM', x: 14, y: 56 },
      { id: 'lcm', pos: 'MF', role: 'CM', x: 38, y: 50 },
      { id: 'rcm', pos: 'MF', role: 'CM', x: 62, y: 50 },
      { id: 'rm', pos: 'MF', role: 'RM', x: 86, y: 56 },
      { id: 'st1', pos: 'FW', role: 'ST', x: 38, y: 84 },
      { id: 'st2', pos: 'FW', role: 'ST', x: 62, y: 84 },
    ],
  },
  {
    id: '352',
    name: '3-5-2',
    slots: [
      { id: 'gk', pos: 'GK', role: 'GK', x: 50, y: 6 },
      { id: 'lcb', pos: 'DF', role: 'CB', x: 28, y: 22 },
      { id: 'ccb', pos: 'DF', role: 'CB', x: 50, y: 18 },
      { id: 'rcb', pos: 'DF', role: 'CB', x: 72, y: 22 },
      { id: 'lwb', pos: 'MF', role: 'LWB', x: 10, y: 50 },
      { id: 'lcm', pos: 'MF', role: 'CM', x: 35, y: 52 },
      { id: 'ccm', pos: 'MF', role: 'CM', x: 50, y: 46 },
      { id: 'rcm', pos: 'MF', role: 'CM', x: 65, y: 52 },
      { id: 'rwb', pos: 'MF', role: 'RWB', x: 90, y: 50 },
      { id: 'st1', pos: 'FW', role: 'ST', x: 38, y: 85 },
      { id: 'st2', pos: 'FW', role: 'ST', x: 62, y: 85 },
    ],
  },
  {
    id: '4231',
    name: '4-2-3-1',
    slots: [
      { id: 'gk', pos: 'GK', role: 'GK', x: 50, y: 6 },
      { id: 'lb', pos: 'DF', role: 'LB', x: 12, y: 28 },
      { id: 'lcb', pos: 'DF', role: 'CB', x: 37, y: 22 },
      { id: 'rcb', pos: 'DF', role: 'CB', x: 63, y: 22 },
      { id: 'rb', pos: 'DF', role: 'RB', x: 88, y: 28 },
      { id: 'ldm', pos: 'MF', role: 'DM', x: 38, y: 44 },
      { id: 'rdm', pos: 'MF', role: 'DM', x: 62, y: 44 },
      { id: 'lam', pos: 'MF', role: 'AM', x: 20, y: 68 },
      { id: 'cam', pos: 'MF', role: 'AM', x: 50, y: 66 },
      { id: 'ram', pos: 'MF', role: 'AM', x: 80, y: 68 },
      { id: 'st', pos: 'FW', role: 'ST', x: 50, y: 88 },
    ],
  },
]

export const getFormation = (id: string) =>
  FORMATIONS.find((f) => f.id === id) ?? FORMATIONS[0]
