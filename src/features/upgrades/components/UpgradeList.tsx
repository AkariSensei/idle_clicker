import { motion } from 'motion/react'
import { useGameStore } from '../../../stores/gameStore'
import { useSettingsStore } from '../../../stores/settingsStore'
import { formatBig } from '../../../utils/bigNumber'
import { availableUpgrades, ownedUpgrades } from '../upgradeService'
import type { UpgradeCategory } from '../../../data/types'

const CATEGORY_LABEL: Record<UpgradeCategory, string> = {
  stamp: 'Tampon',
  staff: 'Personnel',
  office: 'Bureau',
  service: 'Service',
}

export function UpgradeList() {
  const game = useGameStore((state) => state.game)
  const production = useGameStore((state) => state.production)
  const buy = useGameStore((state) => state.buyUpgrade)
  const notation = useSettingsStore((state) => state.notation)

  const available = availableUpgrades(game, production)
  const owned = ownedUpgrades(game)

  return (
    <div className="flex flex-col gap-2">
      {available.length === 0 && (
        <p className="rounded-sm border-2 border-dashed border-ink/20 p-4 text-center text-sm text-ink-soft">
          Aucune amélioration disponible pour l’instant. Continuez à tamponner.
        </p>
      )}
      {available.map((upgrade) => {
        const affordable = game.visas.gte(upgrade.cost)
        return (
          <motion.button
            key={upgrade.id}
            type="button"
            layout
            disabled={!affordable}
            onClick={() => buy(upgrade.id)}
            whileTap={affordable ? { scale: 0.97 } : undefined}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`rounded-sm border-2 p-3 text-left transition-colors ${
              affordable ? 'border-ink/40 bg-paper hover:border-stamp hover:bg-white' : 'border-ink/15 bg-paper/50 opacity-60'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-stamp">{CATEGORY_LABEL[upgrade.category]}</span>
                <p className="font-display text-base text-ink">{upgrade.name}</p>
              </div>
              <span className={`whitespace-nowrap text-sm font-bold ${affordable ? 'text-stamp' : 'text-ink-soft'}`}>{formatBig(upgrade.cost, notation)}</span>
            </div>
            <p className="text-sm text-ink">{upgrade.description}</p>
            <p className="mt-1 text-xs italic text-ink-soft">{upgrade.flavor}</p>
          </motion.button>
        )
      })}
      {owned.length > 0 && (
        <details className="mt-3 rounded-sm bg-ink/5 p-2">
          <summary className="cursor-pointer text-xs font-bold uppercase tracking-widest text-ink-soft">Acquises ({owned.length})</summary>
          <ul className="mt-2 flex flex-col gap-1 text-sm text-ink">
            {owned.map((upgrade) => (
              <li key={upgrade.id}>
                <span className="font-semibold">{upgrade.name}</span> — <span className="text-ink-soft">{upgrade.description}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}
