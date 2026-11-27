import { describe, expect, it } from 'vitest'
import { big } from '../../utils/bigNumber'
import { createInitialState } from './gameState'
import { buyStaff, buyUpgrade, computeModifiers, maxAffordableStaff, productionPerSecond, staffCost, baseClickValue, isStaffRevealed } from './economyEngine'
import { BALANCE } from '../../data/balance'

describe('coûts du personnel', () => {
  it('suit une progression géométrique', () => {
    expect(staffCost('stagiaire', 0).toNumber()).toBeCloseTo(15)
    expect(staffCost('stagiaire', 1).toNumber()).toBeCloseTo(15 * BALANCE.staffCostGrowth)
    expect(staffCost('stagiaire', 0, 2).toNumber()).toBeCloseTo(15 + 15 * BALANCE.staffCostGrowth)
  })

  it('calcule le maximum achetable', () => {
    expect(maxAffordableStaff('stagiaire', 0, big(14))).toBe(0)
    expect(maxAffordableStaff('stagiaire', 0, big(15))).toBe(1)
    const ten = staffCost('stagiaire', 0, 10)
    expect(maxAffordableStaff('stagiaire', 0, ten)).toBe(10)
  })
})

describe('achats', () => {
  it('refuse un achat trop cher et accepte sinon', () => {
    const state = createInitialState(0)
    expect(buyStaff(state, 'stagiaire', 1)).toBeNull()
    const rich = { ...state, visas: big(100) }
    const after = buyStaff(rich, 'stagiaire', 1)
    expect(after?.staff.stagiaire).toBe(1)
    expect(after?.visas.toNumber()).toBeCloseTo(85)
  })

  it('n’achète pas deux fois la même amélioration', () => {
    const state = { ...createInitialState(0), visas: big(1000) }
    const once = buyUpgrade(state, 'tampon_neuf')
    expect(once).not.toBeNull()
    expect(buyUpgrade(once!, 'tampon_neuf')).toBeNull()
  })
})

describe('production et clic', () => {
  it('additionne la production du personnel', () => {
    const state = { ...createInitialState(0), staff: { ...createInitialState(0).staff, stagiaire: 10, titulaire: 2 } }
    const production = productionPerSecond(state, computeModifiers(state))
    expect(production.toNumber()).toBeCloseTo(10 * 0.1 + 2 * 1)
  })

  it('applique multiplicateurs de personnel, de bureau et de succès', () => {
    const base = createInitialState(0)
    const state = {
      ...base,
      staff: { ...base.staff, stagiaire: 10 },
      upgrades: ['stagiaire_t1', 'machine_a_cafe'],
      achievements: ['premier_coup', 'cent_coups'],
    }
    const production = productionPerSecond(state, computeModifiers(state))
    expect(production.toNumber()).toBeCloseTo(10 * 0.1 * 2 * 1.5 * 1.02)
  })

  it('applique les circulaires', () => {
    const base = createInitialState(0)
    const state = { ...base, staff: { ...base.staff, titulaire: 1 }, circulaires: big(10) }
    expect(productionPerSecond(state, computeModifiers(state)).toNumber()).toBeCloseTo(1.2)
  })

  it('calcule la valeur d’un coup de tampon', () => {
    const state = { ...createInitialState(0), upgrades: ['tampon_neuf', 'tampon_laiton', 'geste_reflexe'] }
    const modifiers = computeModifiers(state)
    expect(baseClickValue(modifiers, big(1000)).toNumber()).toBeCloseTo((1 + 1) * 2 + 1000 * 0.01)
  })
})

describe('révélation du personnel', () => {
  it('révèle le poste suivant quand le précédent est possédé', () => {
    const base = createInitialState(0)
    expect(isStaffRevealed(base, 'stagiaire')).toBe(true)
    expect(isStaffRevealed(base, 'titulaire')).toBe(false)
    expect(isStaffRevealed({ ...base, staff: { ...base.staff, stagiaire: 1 } }, 'titulaire')).toBe(true)
  })
})
