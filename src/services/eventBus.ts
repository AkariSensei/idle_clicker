import type { Decimal } from '../utils/bigNumber'
import type { AchievementDefinition } from '../data/types'

export interface GameEvents {
  stamp: { gain: Decimal; perfect: boolean; critical: boolean; combo: number; visitorServed: boolean }
  purchase: { kind: 'staff' | 'upgrade'; id: string }
  achievement: { achievement: AchievementDefinition }
  golden: { reward: Decimal }
  reform: { circulaires: Decimal }
}

type AnyHandler = (payload: never) => void

const handlers = new Map<keyof GameEvents, Set<AnyHandler>>()

export function onGameEvent<K extends keyof GameEvents>(event: K, handler: (payload: GameEvents[K]) => void): () => void {
  let set = handlers.get(event)
  if (!set) {
    set = new Set()
    handlers.set(event, set)
  }
  const entry = handler as AnyHandler
  set.add(entry)
  return () => {
    set.delete(entry)
  }
}

export function emitGameEvent<K extends keyof GameEvents>(event: K, payload: GameEvents[K]): void {
  handlers.get(event)?.forEach((handler) => (handler as (payload: GameEvents[K]) => void)(payload))
}
