import type { Requirement } from '../../data/types'
import type { GameState } from '../economy/gameState'
import { totalStaffCount } from '../economy/economyEngine'
import type { Decimal } from '../../utils/bigNumber'

export interface RequirementContext {
  productionPerSecond: Decimal
}

export function isRequirementMet(state: GameState, requirement: Requirement, context: RequirementContext): boolean {
  switch (requirement.type) {
    case 'totalVisas':
      return state.totalVisasRun.gte(requirement.amount)
    case 'lifetimeVisas':
      return state.totalVisasLifetime.gte(requirement.amount)
    case 'productionPerSecond':
      return context.productionPerSecond.gte(requirement.amount)
    case 'staffCount':
      return (state.staff[requirement.staffId] ?? 0) >= requirement.count
    case 'totalStaff':
      return totalStaffCount(state) >= requirement.count
    case 'clicks':
      return state.stats.clicks >= requirement.count
    case 'perfectStamps':
      return state.stats.perfectStamps >= requirement.count
    case 'visitorsServed':
      return state.stats.visitorsServed >= requirement.count
    case 'goldenClaimed':
      return state.stats.goldenClaimed >= requirement.count
    case 'bestCombo':
      return state.stats.bestCombo >= requirement.count
    case 'reforms':
      return state.stats.reforms >= requirement.count
    case 'upgradeOwned':
      return state.upgrades.includes(requirement.upgradeId)
    case 'achievementCount':
      return state.achievements.length >= requirement.count
    case 'all':
      return requirement.of.every((sub) => isRequirementMet(state, sub, context))
  }
}
