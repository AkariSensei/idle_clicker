import { describe, expect, it } from 'vitest'
import { big } from '../utils/bigNumber'
import { createInitialState } from '../features/economy/gameState'
import { BACKUP_KEY, SAVE_KEY, decodeSaveFile, encodeSaveFile, exportSave, importSave, loadGame, saveGame } from './saveService'
import type { StorageLike } from './saveService'
import { computeOfflineReport } from './offlineService'
import { applyReform, circulairesForReform } from '../features/prestige/prestigeService'
import { unlockAchievements } from '../features/achievements/achievementService'
import { formatBig } from '../utils/bigNumber'

function memoryStorage(): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>()
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
  }
}

function sampleState() {
  const base = createInitialState(1000)
  return {
    ...base,
    visas: big('1.5e42'),
    totalVisasRun: big('2e42'),
    totalVisasLifetime: big('3e45'),
    staff: { ...base.staff, stagiaire: 42, comite: 3 },
    upgrades: ['tampon_neuf', 'machine_a_cafe'],
    achievements: ['premier_coup'],
    stats: { ...base.stats, clicks: 1234 },
  }
}

describe('sauvegarde', () => {
  it('fait un aller-retour sans perte, y compris sur les très grands nombres', () => {
    const state = sampleState()
    const restored = decodeSaveFile(encodeSaveFile(state, 5000), 5000)
    expect(restored).not.toBeNull()
    expect(restored!.visas.eq(state.visas)).toBe(true)
    expect(restored!.totalVisasLifetime.eq(state.totalVisasLifetime)).toBe(true)
    expect(restored!.staff.stagiaire).toBe(42)
    expect(restored!.upgrades).toEqual(['tampon_neuf', 'machine_a_cafe'])
    expect(restored!.stats.clicks).toBe(1234)
    expect(restored!.lastSavedAt).toBe(5000)
  })

  it('rejette une sauvegarde modifiée (checksum)', () => {
    const text = encodeSaveFile(sampleState(), 5000).replace('"stagiaire":42', '"stagiaire":9999')
    expect(decodeSaveFile(text)).toBeNull()
  })

  it('rejette du texte invalide', () => {
    expect(decodeSaveFile('pas du json')).toBeNull()
    expect(decodeSaveFile('{"format":"autre"}')).toBeNull()
  })

  it('ignore les identifiants inconnus', () => {
    const state = { ...sampleState(), upgrades: ['tampon_neuf', 'inexistant'] }
    expect(decodeSaveFile(encodeSaveFile(state))!.upgrades).toEqual(['tampon_neuf'])
  })

  it('se rabat sur la sauvegarde de secours si la principale est corrompue', () => {
    const storage = memoryStorage()
    saveGame(storage, sampleState(), 1)
    saveGame(storage, { ...sampleState(), stats: { ...sampleState().stats, clicks: 5 } }, 2)
    expect(storage.data.has(BACKUP_KEY)).toBe(true)
    storage.setItem(SAVE_KEY, '{corrompu')
    const result = loadGame(storage)
    expect(result.status).toBe('loaded')
    if (result.status === 'loaded') {
      expect(result.source).toBe('backup')
      expect(result.state.stats.clicks).toBe(1234)
    }
  })

  it('exporte et importe en base64', () => {
    const code = exportSave(sampleState())
    expect(importSave(code)!.visas.eq(big('1.5e42'))).toBe(true)
    expect(importSave('!!!')).toBeNull()
  })
})

describe('hors ligne', () => {
  it('crédite la production avec efficacité et plafond', () => {
    const report = computeOfflineReport(3600_000, big(10), 0.5)
    expect(report.gain.toNumber()).toBeCloseTo(3600 * 10 * 0.5)
    const capped = computeOfflineReport(100 * 3600_000, big(1), 1)
    expect(capped.creditedSeconds).toBe(8 * 3600)
  })
})

describe('réforme', () => {
  it('donne des circulaires et conserve les succès', () => {
    const state = { ...sampleState(), totalVisasRun: big(8e9) }
    expect(circulairesForReform(state).toNumber()).toBe(2)
    const after = applyReform(state, 9999)
    expect(after.circulaires.toNumber()).toBe(2)
    expect(after.visas.toNumber()).toBe(0)
    expect(after.staff.stagiaire).toBe(0)
    expect(after.achievements).toEqual(['premier_coup'])
    expect(after.stats.reforms).toBe(1)
    expect(after.totalVisasLifetime.eq(state.totalVisasLifetime)).toBe(true)
  })

  it('ne fait rien sous le seuil', () => {
    const state = createInitialState(0)
    expect(applyReform(state)).toBe(state)
  })
})

describe('succès', () => {
  it('débloque les succès en cascade', () => {
    const state = { ...createInitialState(0), stats: { ...createInitialState(0).stats, clicks: 100 } }
    const { unlocked } = unlockAchievements(state, { productionPerSecond: big(0) })
    expect(unlocked.map((a) => a.id)).toEqual(expect.arrayContaining(['premier_coup', 'cent_coups']))
  })
})

describe('format des nombres', () => {
  it('formate en français avec suffixes', () => {
    expect(formatBig(big(999))).toBe('999')
    expect(formatBig(big(12345)).replace(/\s/g, ' ')).toBe('12 345')
    expect(formatBig(big(1.5e6))).toBe('1,50 M')
    expect(formatBig(big(2.34e9))).toBe('2,34 Md')
    expect(formatBig(big('1e100'))).toBe('1,00e100')
    expect(formatBig(big(1.5e6), 'scientific')).toBe('1,50e6')
  })
})
