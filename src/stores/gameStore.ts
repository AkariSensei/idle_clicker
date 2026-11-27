import { create } from 'zustand'
import { Decimal, big } from '../utils/bigNumber'
import { defaultRandom } from '../utils/random'
import type { RandomSource } from '../utils/random'
import { createInitialState } from '../features/economy/gameState'
import type { GameState } from '../features/economy/gameState'
import { buyStaff, buyUpgrade, computeModifiers, productionPerSecond, addVisas } from '../features/economy/economyEngine'
import type { Modifiers } from '../features/economy/economyEngine'
import { claimGolden, stamp, tick } from '../features/gameplay/gameplayEngine'
import { unlockAchievements } from '../features/achievements/achievementService'
import { applyReform, circulairesForReform } from '../features/prestige/prestigeService'
import { computeOfflineReport } from '../services/offlineService'
import type { OfflineReport } from '../services/offlineService'
import { BALANCE } from '../data/balance'
import { STAFF } from '../data/staff'
import { UPGRADES } from '../data/upgrades'
import { emitGameEvent } from '../services/eventBus'

interface GameStore {
  game: GameState
  modifiers: Modifiers
  production: Decimal
  offlineReport: OfflineReport | null
  timeScale: number
  stamp: (perfect: boolean) => void
  buyStaff: (staffId: string, quantity: number) => boolean
  buyUpgrade: (upgradeId: string) => boolean
  claimGolden: () => void
  tick: (seconds: number) => void
  reform: () => boolean
  hydrate: (state: GameState, now?: number) => void
  dismissOfflineReport: () => void
  reset: () => void
  debug: {
    addVisas: (amount: number) => void
    multiplyVisas: (factor: number) => void
    unlockAllUpgrades: () => void
    addStaff: (quantity: number) => void
    spawnGolden: () => void
    setTimeScale: (scale: number) => void
    skipTime: (seconds: number) => void
  }
}

let random: RandomSource = defaultRandom

export function setGameRandom(source: RandomSource): void {
  random = source
}

function derive(game: GameState): Pick<GameStore, 'game' | 'modifiers' | 'production'> {
  const modifiers = computeModifiers(game)
  return { game, modifiers, production: productionPerSecond(game, modifiers) }
}

function withAchievements(game: GameState): Pick<GameStore, 'game' | 'modifiers' | 'production'> {
  let derived = derive(game)
  const { state, unlocked } = unlockAchievements(derived.game, { productionPerSecond: derived.production })
  if (unlocked.length > 0) {
    derived = derive(state)
    unlocked.forEach((achievement) => emitGameEvent('achievement', { achievement }))
  }
  return derived
}

let achievementCheckAccumulator = 0

export const useGameStore = create<GameStore>((set, get) => ({
  ...derive(createInitialState()),
  offlineReport: null,
  timeScale: 1,

  stamp: (perfect) => {
    const { game, modifiers, production } = get()
    const result = stamp(game, perfect, modifiers, production, random)
    set(withAchievements(result.state))
    emitGameEvent('stamp', {
      gain: result.gain,
      perfect: result.perfect,
      critical: result.critical,
      combo: result.combo,
      visitorServed: result.visitorServed,
    })
  },

  buyStaff: (staffId, quantity) => {
    const next = buyStaff(get().game, staffId, quantity)
    if (!next) return false
    set(withAchievements(next))
    emitGameEvent('purchase', { kind: 'staff', id: staffId })
    return true
  },

  buyUpgrade: (upgradeId) => {
    const next = buyUpgrade(get().game, upgradeId)
    if (!next) return false
    set(withAchievements(next))
    emitGameEvent('purchase', { kind: 'upgrade', id: upgradeId })
    return true
  },

  claimGolden: () => {
    const { game, modifiers, production } = get()
    const result = claimGolden(game, modifiers, production, random)
    if (!result) return
    set(withAchievements(result.state))
    emitGameEvent('golden', { reward: result.reward })
  },

  tick: (seconds) => {
    const { game, modifiers, production, timeScale } = get()
    const scaled = seconds * timeScale
    let remaining = scaled
    let next = game
    while (remaining > 0) {
      const step = Math.min(remaining, BALANCE.maxTickSeconds)
      next = tick(next, step, modifiers, production, random)
      remaining -= step
    }
    achievementCheckAccumulator += seconds
    if (achievementCheckAccumulator >= 1) {
      achievementCheckAccumulator = 0
      set(withAchievements(next))
    } else {
      set({ game: next })
    }
  },

  reform: () => {
    const { game } = get()
    const gain = circulairesForReform(game)
    if (gain.lt(1)) return false
    set(withAchievements(applyReform(game)))
    emitGameEvent('reform', { circulaires: gain })
    return true
  },

  hydrate: (state, now = Date.now()) => {
    const derived = derive(state)
    const report = computeOfflineReport(now - state.lastSavedAt, derived.production, derived.modifiers.offlineEfficiency)
    const credited = report.gain.gt(0) ? addVisas(state, report.gain) : state
    set({
      ...withAchievements({ ...credited, lastSavedAt: now }),
      offlineReport: report.elapsedSeconds >= BALANCE.offlineMinSecondsForReport && report.gain.gt(0) ? report : null,
    })
  },

  dismissOfflineReport: () => set({ offlineReport: null }),

  reset: () => set({ ...derive(createInitialState()), offlineReport: null, timeScale: 1 }),

  debug: {
    addVisas: (amount) => set(withAchievements(addVisas(get().game, big(amount)))),
    multiplyVisas: (factor) => {
      const { game } = get()
      set(withAchievements(addVisas(game, game.visas.mul(Math.max(0, factor - 1)).add(1))))
    },
    unlockAllUpgrades: () => {
      const { game } = get()
      set(withAchievements({ ...game, upgrades: UPGRADES.map((upgrade) => upgrade.id) }))
    },
    addStaff: (quantity) => {
      const { game } = get()
      const staff = Object.fromEntries(STAFF.map((definition) => [definition.id, (game.staff[definition.id] ?? 0) + quantity]))
      set(withAchievements({ ...game, staff }))
    },
    spawnGolden: () => {
      const { game } = get()
      set({ game: { ...game, golden: { ...game.golden, nextAt: game.gameTime, active: null } } })
      get().tick(0.001)
    },
    setTimeScale: (scale) => set({ timeScale: Math.max(0, scale) }),
    skipTime: (seconds) => {
      const { game, production } = get()
      set(withAchievements(addVisas({ ...game, gameTime: game.gameTime + seconds }, production.mul(seconds))))
    },
  },
}))
