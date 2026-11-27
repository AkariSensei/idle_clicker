import { describe, expect, it } from 'vitest'
import { big } from '../../utils/bigNumber'
import { createInitialState } from '../economy/gameState'
import { computeModifiers } from '../economy/economyEngine'
import { claimGolden, stamp, tick } from './gameplayEngine'
import { BALANCE } from '../../data/balance'

const fixed = (value: number) => () => value

describe('tampon', () => {
  it('rapporte 1 Visa par coup simple et fait avancer le formulaire', () => {
    const state = createInitialState(0)
    const result = stamp(state, false, computeModifiers(state), big(0), fixed(0.99))
    expect(result.gain.toNumber()).toBe(1)
    expect(result.state.visas.toNumber()).toBe(1)
    expect(result.state.queue.formsLeft).toBe(state.queue.formsLeft - 1)
    expect(result.state.stats.clicks).toBe(1)
  })

  it('double le gain et lance un combo sur tampon parfait', () => {
    const state = createInitialState(0)
    const first = stamp(state, true, computeModifiers(state), big(0), fixed(0.99))
    expect(first.combo).toBe(1)
    expect(first.gain.toNumber()).toBeCloseTo(BALANCE.perfectStampMultiplier * (1 + BALANCE.comboStep))
    const second = stamp(first.state, true, computeModifiers(first.state), big(0), fixed(0.99))
    expect(second.combo).toBe(2)
  })

  it('casse le combo sur un tampon raté', () => {
    const state = createInitialState(0)
    const first = stamp(state, true, computeModifiers(state), big(0), fixed(0.99))
    const miss = stamp(first.state, false, computeModifiers(first.state), big(0), fixed(0.99))
    expect(miss.combo).toBe(0)
  })

  it('appelle l’usager suivant quand tous ses formulaires sont tamponnés', () => {
    let state = createInitialState(0)
    const forms = state.queue.formsLeft
    for (let i = 0; i < forms; i++) state = stamp(state, false, computeModifiers(state), big(0), fixed(0.5)).state
    expect(state.stats.visitorsServed).toBe(1)
    expect(state.queue.ticketNumber).toBe(2)
  })
})

describe('tick', () => {
  it('ajoute la production et avance le temps', () => {
    const state = createInitialState(0)
    const next = tick(state, 0.5, computeModifiers(state), big(10), fixed(0.5))
    expect(next.visas.toNumber()).toBeCloseTo(5)
    expect(next.gameTime).toBeCloseTo(0.5)
  })

  it('fait apparaître puis expirer l’usager prioritaire', () => {
    const state = { ...createInitialState(0), gameTime: BALANCE.golden.minDelaySeconds - 0.1 }
    const modifiers = computeModifiers(state)
    const spawned = tick(state, 0.5, modifiers, big(0), fixed(0.5))
    expect(spawned.golden.active).not.toBeNull()
    let expired = spawned
    for (let i = 0; i < BALANCE.golden.lifetimeSeconds + 1; i++) expired = tick(expired, 1, modifiers, big(0), fixed(0.5))
    expect(expired.golden.active).toBeNull()
    expect(expired.golden.nextAt).toBeGreaterThan(expired.gameTime)
  })

  it('récompense l’usager prioritaire avec un plafond', () => {
    const base = createInitialState(0)
    const state = { ...base, visas: big(1e12), golden: { nextAt: 0, active: { spawnedAt: 0, expiresAt: 12, x: 0.5, y: 0.5 } } }
    const result = claimGolden(state, computeModifiers(state), big(100), fixed(0.5))
    expect(result).not.toBeNull()
    expect(result!.reward.toNumber()).toBeCloseTo(100 * BALANCE.golden.productionSecondsCap + BALANCE.golden.clickValueBonus)
    expect(result!.state.stats.goldenClaimed).toBe(1)
    expect(result!.state.golden.active).toBeNull()
  })
})
