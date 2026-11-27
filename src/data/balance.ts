export const BALANCE = {
  tickIntervalMs: 100,
  maxTickSeconds: 1,
  autosaveIntervalMs: 15_000,

  staffCostGrowth: 1.15,
  staffRevealRatio: 0.6,

  baseClickValue: 1,
  perfectStampMultiplier: 2,
  perfectZoneRatio: 0.34,
  comboStep: 0.1,
  comboMax: 10,
  comboTimeoutSeconds: 2.5,
  critMultiplier: 2,

  achievementProductionBonus: 0.01,

  offlineMaxHours: 8,
  offlineBaseEfficiency: 0.5,
  offlineMinSecondsForReport: 60,

  golden: {
    minDelaySeconds: 90,
    maxDelaySeconds: 240,
    lifetimeSeconds: 12,
    bankShare: 0.1,
    productionSecondsCap: 120,
    clickValueBonus: 10,
  },

  prestige: {
    minRunVisas: 1e9,
    divisor: 1e9,
    exponent: 1 / 3,
    bonusPerCirculaire: 0.02,
  },
} as const
