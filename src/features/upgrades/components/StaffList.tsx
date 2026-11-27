import { useState } from 'react'
import { motion } from 'motion/react'
import { useGameStore } from '../../../stores/gameStore'
import { useSettingsStore } from '../../../stores/settingsStore'
import { STAFF } from '../../../data/staff'
import { formatBig } from '../../../utils/bigNumber'
import { isStaffRevealed, maxAffordableStaff, staffCost, staffProductionPerUnit } from '../../economy/economyEngine'

type BuyMode = 1 | 10 | 'max'

export function StaffList() {
  const [mode, setMode] = useState<BuyMode>(1)
  const game = useGameStore((state) => state.game)
  const modifiers = useGameStore((state) => state.modifiers)
  const buy = useGameStore((state) => state.buyStaff)
  const notation = useSettingsStore((state) => state.notation)

  const revealed = STAFF.filter((staff) => isStaffRevealed(game, staff.id))
  const hiddenCount = STAFF.length - revealed.length

  return (
    <div className="flex flex-col gap-2">
      <div className="mb-1 flex items-center justify-end gap-1" role="group" aria-label="Quantité d’achat">
        {([1, 10, 'max'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setMode(option)}
            aria-pressed={mode === option}
            className={`rounded px-2.5 py-1 text-xs font-bold uppercase ${mode === option ? 'bg-ink text-paper' : 'bg-ink/10 text-ink hover:bg-ink/20'}`}
          >
            {option === 'max' ? 'Max' : `×${option}`}
          </button>
        ))}
      </div>
      {revealed.map((staff) => {
        const owned = game.staff[staff.id] ?? 0
        const quantity = mode === 'max' ? Math.max(1, maxAffordableStaff(staff.id, owned, game.visas)) : mode
        const cost = staffCost(staff.id, owned, quantity)
        const affordable = game.visas.gte(cost)
        const perUnit = staffProductionPerUnit(staff, modifiers)
        return (
          <motion.button
            key={staff.id}
            type="button"
            layout
            disabled={!affordable}
            onClick={() => buy(staff.id, quantity)}
            whileTap={affordable ? { scale: 0.97 } : undefined}
            className={`group flex items-center gap-3 rounded-sm border-2 p-3 text-left transition-colors ${
              affordable ? 'border-ink/40 bg-paper hover:border-stamp hover:bg-white' : 'border-ink/15 bg-paper/50 opacity-60'
            }`}
            title={staff.flavor}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-base text-ink">{staff.name}</p>
              <p className="text-xs text-ink-soft">{staff.description}</p>
              <p className="mt-1 text-xs font-semibold text-ink-soft">
                {formatBig(perUnit, notation)} /s chacun · {formatBig(perUnit.mul(owned), notation)} /s au total
              </p>
            </div>
            <div className="flex flex-col items-end">
              <span className="font-display text-3xl text-ink/70">{owned}</span>
              <span className={`text-sm font-bold ${affordable ? 'text-stamp' : 'text-ink-soft'}`}>
                {quantity > 1 ? `×${quantity} · ` : ''}
                {formatBig(cost, notation)}
              </span>
            </div>
          </motion.button>
        )
      })}
      {hiddenCount > 0 && (
        <p className="mt-2 rounded-sm border-2 border-dashed border-ink/20 p-3 text-center text-xs font-bold uppercase tracking-widest text-ink-soft">
          {hiddenCount} poste{hiddenCount > 1 ? 's' : ''} encore classé{hiddenCount > 1 ? 's' : ''} confidentiel{hiddenCount > 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}
