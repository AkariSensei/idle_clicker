import { Decimal, ZERO, big } from '../../utils/bigNumber'
import { BALANCE } from '../../data/balance'
import { STAFF, STAFF_BY_ID } from '../../data/staff'
import { UPGRADES_BY_ID } from '../../data/upgrades'
import type { StaffDefinition } from '../../data/types'
import type { GameState } from './gameState'

export interface Modifiers {
  clickAdd: number
  clickMultiplier: number
  clickPercentOfProduction: number
  critChance: number
  staffMultipliers: Record<string, number>
  officeMultiplier: number
  metaMultiplier: Decimal
  offlineEfficiency: number
  goldenFrequency: number
}

export function totalStaffCount(state: GameState): number {
  return Object.values(state.staff).reduce((sum, count) => sum + count, 0)
}

export function computeModifiers(state: GameState): Modifiers {
  const modifiers: Modifiers = {
    clickAdd: 0,
    clickMultiplier: 1,
    clickPercentOfProduction: 0,
    critChance: 0,
    staffMultipliers: Object.fromEntries(STAFF.map((staff) => [staff.id, 1])),
    officeMultiplier: 1,
    metaMultiplier: big(1),
    offlineEfficiency: BALANCE.offlineBaseEfficiency,
    goldenFrequency: 1,
  }

  for (const upgradeId of state.upgrades) {
    const upgrade = UPGRADES_BY_ID.get(upgradeId)
    if (!upgrade) continue
    for (const effect of upgrade.effects) {
      switch (effect.type) {
        case 'clickAdd':
          modifiers.clickAdd += effect.amount
          break
        case 'clickMultiplier':
          modifiers.clickMultiplier *= effect.factor
          break
        case 'clickPercentOfProduction':
          modifiers.clickPercentOfProduction += effect.percent
          break
        case 'critChance':
          modifiers.critChance = Math.min(1, modifiers.critChance + effect.chance)
          break
        case 'staffMultiplier':
          modifiers.staffMultipliers[effect.staffId] = (modifiers.staffMultipliers[effect.staffId] ?? 1) * effect.factor
          break
        case 'globalMultiplier':
          modifiers.officeMultiplier *= effect.factor
          break
        case 'offlineEfficiency':
          modifiers.offlineEfficiency = Math.min(1, modifiers.offlineEfficiency + effect.add)
          break
        case 'goldenFrequency':
          modifiers.goldenFrequency *= effect.factor
          break
      }
    }
  }

  const achievementBonus = 1 + state.achievements.length * BALANCE.achievementProductionBonus
  const circulaireBonus = state.circulaires.mul(BALANCE.prestige.bonusPerCirculaire).add(1)
  modifiers.metaMultiplier = circulaireBonus.mul(achievementBonus)
  return modifiers
}

export function staffProductionPerUnit(staff: StaffDefinition, modifiers: Modifiers): Decimal {
  return big(staff.baseProduction)
    .mul(modifiers.staffMultipliers[staff.id] ?? 1)
    .mul(modifiers.officeMultiplier)
    .mul(modifiers.metaMultiplier)
}

export function productionPerSecond(state: GameState, modifiers: Modifiers): Decimal {
  let total = ZERO
  for (const staff of STAFF) {
    const count = state.staff[staff.id] ?? 0
    if (count > 0) total = total.add(staffProductionPerUnit(staff, modifiers).mul(count))
  }
  return total
}

export function baseClickValue(modifiers: Modifiers, production: Decimal): Decimal {
  const flat = big(BALANCE.baseClickValue + modifiers.clickAdd).mul(modifiers.clickMultiplier)
  return flat.add(production.mul(modifiers.clickPercentOfProduction)).mul(modifiers.metaMultiplier)
}

export function staffCost(staffId: string, owned: number, quantity = 1): Decimal {
  const staff = STAFF_BY_ID.get(staffId)
  if (!staff) return big(Infinity)
  return Decimal.sumGeometricSeries(quantity, staff.baseCost, BALANCE.staffCostGrowth, owned)
}

export function maxAffordableStaff(staffId: string, owned: number, visas: Decimal): number {
  const staff = STAFF_BY_ID.get(staffId)
  if (!staff) return 0
  return Decimal.affordGeometricSeries(visas, staff.baseCost, BALANCE.staffCostGrowth, owned).toNumber()
}

export function isStaffRevealed(state: GameState, staffId: string): boolean {
  const index = STAFF.findIndex((staff) => staff.id === staffId)
  if (index <= 0) return true
  const staff = STAFF[index]
  if ((state.staff[staffId] ?? 0) > 0) return true
  const previousOwned = (state.staff[STAFF[index - 1].id] ?? 0) > 0
  return previousOwned || state.totalVisasRun.gte(staff.baseCost * BALANCE.staffRevealRatio)
}

export function addVisas(state: GameState, amount: Decimal): GameState {
  if (amount.lte(0)) return state
  return {
    ...state,
    visas: state.visas.add(amount),
    totalVisasRun: state.totalVisasRun.add(amount),
    totalVisasLifetime: state.totalVisasLifetime.add(amount),
  }
}

export function buyStaff(state: GameState, staffId: string, quantity: number): GameState | null {
  if (quantity <= 0 || !STAFF_BY_ID.has(staffId)) return null
  const owned = state.staff[staffId] ?? 0
  const cost = staffCost(staffId, owned, quantity)
  if (state.visas.lt(cost)) return null
  return {
    ...state,
    visas: state.visas.sub(cost),
    staff: { ...state.staff, [staffId]: owned + quantity },
  }
}

export function buyUpgrade(state: GameState, upgradeId: string): GameState | null {
  const upgrade = UPGRADES_BY_ID.get(upgradeId)
  if (!upgrade || state.upgrades.includes(upgradeId)) return null
  if (state.visas.lt(upgrade.cost)) return null
  return {
    ...state,
    visas: state.visas.sub(upgrade.cost),
    upgrades: [...state.upgrades, upgradeId],
  }
}
