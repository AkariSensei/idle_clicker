import { deserializeBig, serializeBig } from '../utils/bigNumber'
import { UPGRADES_BY_ID } from '../data/upgrades'
import { ACHIEVEMENTS_BY_ID } from '../data/achievements'
import { VISITORS_BY_ID, DEFAULT_VISITOR_ID } from '../data/visitors'
import { SAVE_VERSION, createEmptyStaff, createInitialState } from '../features/economy/gameState'
import type { GameState } from '../features/economy/gameState'

export const SAVE_KEY = 'tampon.save'
export const BACKUP_KEY = 'tampon.save.backup'
const SAVE_FORMAT = 'tampon-save'

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

interface SaveFile {
  format: typeof SAVE_FORMAT
  version: number
  savedAt: number
  checksum: string
  data: SerializedState
}

type SerializedState = Record<string, unknown>

function createMemoryStorage(): StorageLike {
  const data = new Map<string, string>()
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
  }
}

let browserStorage: StorageLike | null = null

export function getBrowserStorage(): StorageLike {
  if (browserStorage) return browserStorage
  try {
    const storage = window.localStorage
    const probe = '__tampon_probe__'
    storage.setItem(probe, probe)
    storage.removeItem(probe)
    browserStorage = storage
  } catch {
    browserStorage = createMemoryStorage()
  }
  return browserStorage
}

export function isPersistentStorageAvailable(): boolean {
  try {
    return getBrowserStorage() === window.localStorage
  } catch {
    return false
  }
}

export type LoadResult =
  | { status: 'empty' }
  | { status: 'loaded'; state: GameState; source: 'main' | 'backup' }
  | { status: 'corrupted' }

function checksum(text: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function asRecord(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {}
}

function asKnownIds(value: unknown, known: ReadonlyMap<string, unknown>): string[] {
  if (!Array.isArray(value)) return []
  return [...new Set(value.filter((id): id is string => typeof id === 'string' && known.has(id)))]
}

export function serializeState(state: GameState): SerializedState {
  return {
    visas: serializeBig(state.visas),
    totalVisasRun: serializeBig(state.totalVisasRun),
    totalVisasLifetime: serializeBig(state.totalVisasLifetime),
    circulaires: serializeBig(state.circulaires),
    staff: state.staff,
    upgrades: state.upgrades,
    achievements: state.achievements,
    stats: state.stats,
    queue: state.queue,
    combo: { count: state.combo.count, lastStampAt: Number.isFinite(state.combo.lastStampAt) ? state.combo.lastStampAt : null },
    golden: { nextAt: state.golden.nextAt },
    gameTime: state.gameTime,
    createdAt: state.createdAt,
    lastSavedAt: state.lastSavedAt,
  }
}

export function deserializeState(raw: SerializedState, now: number = Date.now()): GameState {
  const base = createInitialState(now)
  const staffRaw = asRecord(raw.staff)
  const staff = createEmptyStaff()
  for (const id of Object.keys(staff)) {
    staff[id] = Math.max(0, Math.floor(asNumber(staffRaw[id], 0)))
  }
  const stats = asRecord(raw.stats)
  const queue = asRecord(raw.queue)
  const combo = asRecord(raw.combo)
  const golden = asRecord(raw.golden)
  const visitorId = typeof queue.visitorId === 'string' && VISITORS_BY_ID.has(queue.visitorId) ? queue.visitorId : DEFAULT_VISITOR_ID
  const formsTotal = Math.max(1, Math.floor(asNumber(queue.formsTotal, base.queue.formsTotal)))
  const gameTime = Math.max(0, asNumber(raw.gameTime, 0))

  return {
    visas: deserializeBig(raw.visas),
    totalVisasRun: deserializeBig(raw.totalVisasRun),
    totalVisasLifetime: deserializeBig(raw.totalVisasLifetime),
    circulaires: deserializeBig(raw.circulaires),
    staff,
    upgrades: asKnownIds(raw.upgrades, UPGRADES_BY_ID),
    achievements: asKnownIds(raw.achievements, ACHIEVEMENTS_BY_ID),
    stats: {
      clicks: Math.max(0, asNumber(stats.clicks, 0)),
      perfectStamps: Math.max(0, asNumber(stats.perfectStamps, 0)),
      visitorsServed: Math.max(0, asNumber(stats.visitorsServed, 0)),
      goldenClaimed: Math.max(0, asNumber(stats.goldenClaimed, 0)),
      reforms: Math.max(0, asNumber(stats.reforms, 0)),
      bestCombo: Math.max(0, asNumber(stats.bestCombo, 0)),
      playTimeSeconds: Math.max(0, asNumber(stats.playTimeSeconds, 0)),
    },
    queue: {
      visitorId,
      formsTotal,
      formsLeft: Math.min(formsTotal, Math.max(1, Math.floor(asNumber(queue.formsLeft, formsTotal)))),
      ticketNumber: Math.max(1, Math.floor(asNumber(queue.ticketNumber, 1))),
    },
    combo: { count: 0, lastStampAt: asNumber(combo.lastStampAt, -Infinity) },
    golden: { nextAt: Math.max(gameTime, asNumber(golden.nextAt, base.golden.nextAt)), active: null },
    gameTime,
    createdAt: asNumber(raw.createdAt, now),
    lastSavedAt: asNumber(raw.lastSavedAt, now),
  }
}

const MIGRATIONS: Record<number, (data: SerializedState) => SerializedState> = {}

function migrate(data: SerializedState, fromVersion: number): SerializedState {
  let current = data
  for (let version = fromVersion; version < SAVE_VERSION; version++) {
    const step = MIGRATIONS[version]
    if (step) current = step(current)
  }
  return current
}

export function encodeSaveFile(state: GameState, now: number = Date.now()): string {
  const data = serializeState({ ...state, lastSavedAt: now })
  const file: SaveFile = { format: SAVE_FORMAT, version: SAVE_VERSION, savedAt: now, checksum: checksum(JSON.stringify(data)), data }
  return JSON.stringify(file)
}

export function decodeSaveFile(text: string, now: number = Date.now()): GameState | null {
  try {
    const parsed = asRecord(JSON.parse(text))
    if (parsed.format !== SAVE_FORMAT) return null
    const version = asNumber(parsed.version, 0)
    if (version < 1 || version > SAVE_VERSION) return null
    const data = asRecord(parsed.data)
    if (parsed.checksum !== checksum(JSON.stringify(data))) return null
    return deserializeState(migrate(data, version), now)
  } catch {
    return null
  }
}

export function saveGame(storage: StorageLike, state: GameState, now: number = Date.now()): boolean {
  try {
    const encoded = encodeSaveFile(state, now)
    const previous = storage.getItem(SAVE_KEY)
    if (previous && decodeSaveFile(previous, now)) storage.setItem(BACKUP_KEY, previous)
    storage.setItem(SAVE_KEY, encoded)
    return true
  } catch {
    return false
  }
}

export function loadGame(storage: StorageLike, now: number = Date.now()): LoadResult {
  const main = storage.getItem(SAVE_KEY)
  const backup = storage.getItem(BACKUP_KEY)
  if (!main && !backup) return { status: 'empty' }
  if (main) {
    const state = decodeSaveFile(main, now)
    if (state) return { status: 'loaded', state, source: 'main' }
  }
  if (backup) {
    const state = decodeSaveFile(backup, now)
    if (state) return { status: 'loaded', state, source: 'backup' }
  }
  return { status: 'corrupted' }
}

export function clearSave(storage: StorageLike): void {
  storage.removeItem(SAVE_KEY)
  storage.removeItem(BACKUP_KEY)
}

function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

function fromBase64(encoded: string): string {
  const binary = atob(encoded.trim())
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function exportSave(state: GameState, now: number = Date.now()): string {
  return toBase64(encodeSaveFile(state, now))
}

export function importSave(encoded: string, now: number = Date.now()): GameState | null {
  try {
    return decodeSaveFile(fromBase64(encoded), now)
  } catch {
    return null
  }
}
