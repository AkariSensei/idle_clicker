import { Decimal, ZERO } from '../../utils/bigNumber'
import { STAFF } from '../../data/staff'
import { DEFAULT_VISITOR_ID } from '../../data/visitors'
import { BALANCE } from '../../data/balance'

export const SAVE_VERSION = 1

export interface GameStats {
  clicks: number
  perfectStamps: number
  visitorsServed: number
  goldenClaimed: number
  reforms: number
  bestCombo: number
  playTimeSeconds: number
}

export interface QueueState {
  visitorId: string
  formsLeft: number
  formsTotal: number
  ticketNumber: number
}

export interface ComboState {
  count: number
  lastStampAt: number
}

export interface GoldenVisitorState {
  nextAt: number
  active: { spawnedAt: number; expiresAt: number; x: number; y: number } | null
}

export interface GameState {
  visas: Decimal
  totalVisasRun: Decimal
  totalVisasLifetime: Decimal
  circulaires: Decimal
  staff: Record<string, number>
  upgrades: string[]
  achievements: string[]
  stats: GameStats
  queue: QueueState
  combo: ComboState
  golden: GoldenVisitorState
  gameTime: number
  createdAt: number
  lastSavedAt: number
}

export function createEmptyStaff(): Record<string, number> {
  return Object.fromEntries(STAFF.map((staff) => [staff.id, 0]))
}

export function createInitialState(now: number = Date.now()): GameState {
  return {
    visas: ZERO,
    totalVisasRun: ZERO,
    totalVisasLifetime: ZERO,
    circulaires: ZERO,
    staff: createEmptyStaff(),
    upgrades: [],
    achievements: [],
    stats: {
      clicks: 0,
      perfectStamps: 0,
      visitorsServed: 0,
      goldenClaimed: 0,
      reforms: 0,
      bestCombo: 0,
      playTimeSeconds: 0,
    },
    queue: { visitorId: DEFAULT_VISITOR_ID, formsLeft: 2, formsTotal: 2, ticketNumber: 1 },
    combo: { count: 0, lastStampAt: -Infinity },
    golden: { nextAt: BALANCE.golden.minDelaySeconds, active: null },
    gameTime: 0,
    createdAt: now,
    lastSavedAt: now,
  }
}
