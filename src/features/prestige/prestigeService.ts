import { Decimal, ZERO } from '../../utils/bigNumber'
import { BALANCE } from '../../data/balance'
import { createInitialState } from '../economy/gameState'
import type { GameState } from '../economy/gameState'

export function circulairesForReform(state: GameState): Decimal {
  if (state.totalVisasRun.lt(BALANCE.prestige.minRunVisas)) return ZERO
  return state.totalVisasRun.div(BALANCE.prestige.divisor).pow(BALANCE.prestige.exponent).floor()
}

export function canReform(state: GameState): boolean {
  return circulairesForReform(state).gte(1)
}

export function applyReform(state: GameState, now: number = Date.now()): GameState {
  const gain = circulairesForReform(state)
  if (gain.lt(1)) return state
  const fresh = createInitialState(now)
  return {
    ...fresh,
    totalVisasLifetime: state.totalVisasLifetime,
    circulaires: state.circulaires.add(gain),
    achievements: state.achievements,
    createdAt: state.createdAt,
    stats: {
      ...fresh.stats,
      clicks: state.stats.clicks,
      perfectStamps: state.stats.perfectStamps,
      visitorsServed: state.stats.visitorsServed,
      goldenClaimed: state.stats.goldenClaimed,
      bestCombo: state.stats.bestCombo,
      playTimeSeconds: state.stats.playTimeSeconds,
      reforms: state.stats.reforms + 1,
    },
  }
}
