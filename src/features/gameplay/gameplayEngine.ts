import type { Decimal } from '../../utils/bigNumber'
import { BALANCE } from '../../data/balance'
import { VISITORS } from '../../data/visitors'
import { pickWeighted, randomBetween, randomInt } from '../../utils/random'
import type { RandomSource } from '../../utils/random'
import { addVisas, baseClickValue } from '../economy/economyEngine'
import type { Modifiers } from '../economy/economyEngine'
import type { GameState, QueueState } from '../economy/gameState'

export interface StampResult {
  state: GameState
  gain: Decimal
  perfect: boolean
  critical: boolean
  combo: number
  visitorServed: boolean
}

export function comboMultiplier(combo: number): number {
  return 1 + Math.min(combo, BALANCE.comboMax) * BALANCE.comboStep
}

export function nextVisitor(state: GameState, random: RandomSource): QueueState {
  const eligible = VISITORS.filter((visitor) => state.totalVisasLifetime.gte(visitor.minLifetimeVisas))
  const visitor = pickWeighted(eligible.length > 0 ? eligible : VISITORS.slice(0, 1), random)
  const forms = randomInt(visitor.formsRequired[0], visitor.formsRequired[1], random)
  return {
    visitorId: visitor.id,
    formsLeft: forms,
    formsTotal: forms,
    ticketNumber: state.queue.ticketNumber + 1,
  }
}

export function stamp(state: GameState, perfect: boolean, modifiers: Modifiers, production: Decimal, random: RandomSource): StampResult {
  const withinComboWindow = state.gameTime - state.combo.lastStampAt <= BALANCE.comboTimeoutSeconds
  const combo = perfect ? Math.min(BALANCE.comboMax, withinComboWindow ? state.combo.count + 1 : 1) : 0
  const critical = random() < modifiers.critChance

  let gain = baseClickValue(modifiers, production)
  if (perfect) gain = gain.mul(BALANCE.perfectStampMultiplier).mul(comboMultiplier(combo))
  if (critical) gain = gain.mul(BALANCE.critMultiplier)

  const formsLeft = state.queue.formsLeft - 1
  const visitorServed = formsLeft <= 0

  let next: GameState = addVisas(state, gain)
  next = {
    ...next,
    combo: { count: combo, lastStampAt: state.gameTime },
    stats: {
      ...next.stats,
      clicks: next.stats.clicks + 1,
      perfectStamps: next.stats.perfectStamps + (perfect ? 1 : 0),
      visitorsServed: next.stats.visitorsServed + (visitorServed ? 1 : 0),
      bestCombo: Math.max(next.stats.bestCombo, combo),
    },
    queue: visitorServed ? nextVisitor(next, random) : { ...state.queue, formsLeft },
  }

  return { state: next, gain, perfect, critical, combo, visitorServed }
}

export function scheduleNextGolden(gameTime: number, modifiers: Modifiers, random: RandomSource): number {
  const delay = randomBetween(BALANCE.golden.minDelaySeconds, BALANCE.golden.maxDelaySeconds, random)
  return gameTime + delay / modifiers.goldenFrequency
}

export function tick(state: GameState, seconds: number, modifiers: Modifiers, production: Decimal, random: RandomSource): GameState {
  const dt = Math.max(0, Math.min(seconds, BALANCE.maxTickSeconds))
  if (dt === 0) return state

  let next = addVisas(state, production.mul(dt))
  const gameTime = state.gameTime + dt
  next = {
    ...next,
    gameTime,
    stats: { ...next.stats, playTimeSeconds: next.stats.playTimeSeconds + dt },
  }

  if (next.combo.count > 0 && gameTime - next.combo.lastStampAt > BALANCE.comboTimeoutSeconds) {
    next = { ...next, combo: { ...next.combo, count: 0 } }
  }

  const golden = next.golden
  if (golden.active && gameTime >= golden.active.expiresAt) {
    next = { ...next, golden: { nextAt: scheduleNextGolden(gameTime, modifiers, random), active: null } }
  } else if (!golden.active && gameTime >= golden.nextAt) {
    next = {
      ...next,
      golden: {
        nextAt: golden.nextAt,
        active: {
          spawnedAt: gameTime,
          expiresAt: gameTime + BALANCE.golden.lifetimeSeconds,
          x: randomBetween(0.15, 0.85, random),
          y: randomBetween(0.2, 0.75, random),
        },
      },
    }
  }

  return next
}

export function goldenReward(state: GameState, modifiers: Modifiers, production: Decimal): Decimal {
  const fromBank = state.visas.mul(BALANCE.golden.bankShare)
  const fromProduction = production.mul(BALANCE.golden.productionSecondsCap)
  const capped = fromBank.lt(fromProduction) ? fromBank : fromProduction
  return capped.add(baseClickValue(modifiers, production).mul(BALANCE.golden.clickValueBonus))
}

export function claimGolden(state: GameState, modifiers: Modifiers, production: Decimal, random: RandomSource): { state: GameState; reward: Decimal } | null {
  if (!state.golden.active) return null
  const reward = goldenReward(state, modifiers, production)
  const next = addVisas(state, reward)
  return {
    reward,
    state: {
      ...next,
      stats: { ...next.stats, goldenClaimed: next.stats.goldenClaimed + 1 },
      golden: { nextAt: scheduleNextGolden(state.gameTime, modifiers, random), active: null },
    },
  }
}
