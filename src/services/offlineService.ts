import { BALANCE } from '../data/balance'
import { Decimal, ZERO } from '../utils/bigNumber'

export interface OfflineReport {
  elapsedSeconds: number
  creditedSeconds: number
  efficiency: number
  gain: Decimal
}

export function computeOfflineReport(elapsedMs: number, production: Decimal, efficiency: number): OfflineReport {
  const elapsedSeconds = Math.max(0, elapsedMs / 1000)
  const creditedSeconds = Math.min(elapsedSeconds, BALANCE.offlineMaxHours * 3600)
  const gain = creditedSeconds > 0 ? production.mul(creditedSeconds).mul(efficiency) : ZERO
  return { elapsedSeconds, creditedSeconds, efficiency, gain }
}
