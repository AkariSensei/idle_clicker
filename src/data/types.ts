export type Requirement =
  | { type: 'totalVisas'; amount: number }
  | { type: 'lifetimeVisas'; amount: number }
  | { type: 'productionPerSecond'; amount: number }
  | { type: 'staffCount'; staffId: string; count: number }
  | { type: 'totalStaff'; count: number }
  | { type: 'clicks'; count: number }
  | { type: 'perfectStamps'; count: number }
  | { type: 'visitorsServed'; count: number }
  | { type: 'goldenClaimed'; count: number }
  | { type: 'bestCombo'; count: number }
  | { type: 'reforms'; count: number }
  | { type: 'upgradeOwned'; upgradeId: string }
  | { type: 'achievementCount'; count: number }
  | { type: 'all'; of: Requirement[] }

export type Effect =
  | { type: 'clickAdd'; amount: number }
  | { type: 'clickMultiplier'; factor: number }
  | { type: 'clickPercentOfProduction'; percent: number }
  | { type: 'critChance'; chance: number }
  | { type: 'staffMultiplier'; staffId: string; factor: number }
  | { type: 'globalMultiplier'; factor: number }
  | { type: 'offlineEfficiency'; add: number }
  | { type: 'goldenFrequency'; factor: number }

export interface StaffDefinition {
  id: string
  name: string
  description: string
  flavor: string
  baseCost: number
  baseProduction: number
}

export type UpgradeCategory = 'stamp' | 'staff' | 'office' | 'service'

export interface UpgradeDefinition {
  id: string
  name: string
  description: string
  flavor: string
  category: UpgradeCategory
  cost: number
  effects: Effect[]
  requirement: Requirement
}

export interface AchievementDefinition {
  id: string
  name: string
  description: string
  hidden?: boolean
  requirement: Requirement
}

export type VisitorRarity = 'commun' | 'peu_commun' | 'rare' | 'legendaire'

export interface VisitorDefinition {
  id: string
  name: string
  kind: string
  quote: string
  rarity: VisitorRarity
  weight: number
  minLifetimeVisas: number
  formsRequired: [number, number]
}
