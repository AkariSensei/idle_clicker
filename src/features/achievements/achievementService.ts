import { ACHIEVEMENTS } from '../../data/achievements'
import type { AchievementDefinition } from '../../data/types'
import type { GameState } from '../economy/gameState'
import { isRequirementMet } from '../progression/requirements'
import type { RequirementContext } from '../progression/requirements'

export function unlockAchievements(state: GameState, context: RequirementContext): { state: GameState; unlocked: AchievementDefinition[] } {
  const unlocked: AchievementDefinition[] = []
  let current = state
  let changed = true
  while (changed) {
    changed = false
    for (const achievement of ACHIEVEMENTS) {
      if (current.achievements.includes(achievement.id)) continue
      if (isRequirementMet(current, achievement.requirement, context)) {
        current = { ...current, achievements: [...current.achievements, achievement.id] }
        unlocked.push(achievement)
        changed = true
      }
    }
  }
  return { state: current, unlocked }
}
