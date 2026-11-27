import { UPGRADES } from '../../data/upgrades'
import type { UpgradeDefinition } from '../../data/types'
import type { GameState } from '../economy/gameState'
import type { Decimal } from '../../utils/bigNumber'
import { isRequirementMet } from '../progression/requirements'

export function availableUpgrades(state: GameState, productionPerSecond: Decimal): UpgradeDefinition[] {
  return UPGRADES.filter(
    (upgrade) => !state.upgrades.includes(upgrade.id) && isRequirementMet(state, upgrade.requirement, { productionPerSecond }),
  ).sort((a, b) => a.cost - b.cost)
}

export function ownedUpgrades(state: GameState): UpgradeDefinition[] {
  return UPGRADES.filter((upgrade) => state.upgrades.includes(upgrade.id))
}
