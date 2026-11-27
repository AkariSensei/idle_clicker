import { AnimatePresence, motion } from 'motion/react'
import { Ticket } from 'lucide-react'
import { useGameStore } from '../../../stores/gameStore'
import { useSettingsStore } from '../../../stores/settingsStore'

export function GoldenVisitor() {
  const active = useGameStore((state) => state.game.golden.active)
  const gameTime = useGameStore((state) => state.game.gameTime)
  const claim = useGameStore((state) => state.claimGolden)
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)

  const remaining = active ? Math.max(0, (active.expiresAt - gameTime) / (active.expiresAt - active.spawnedAt)) : 0

  return (
    <AnimatePresence>
      {active && (
        <motion.button
          key={active.spawnedAt}
          type="button"
          onClick={claim}
          aria-label="Usager prioritaire : cliquer pour le servir et obtenir un bonus"
          className="absolute z-20 flex flex-col items-center gap-1"
          style={{ left: `${active.x * 100}%`, top: `${active.y * 100}%` }}
          initial={{ scale: 0, rotate: -30 }}
          animate={reduceMotion ? { scale: 1, rotate: 0 } : { scale: [1, 1.08, 1], rotate: [-6, 6, -6] }}
          exit={{ scale: 0, opacity: 0 }}
          transition={reduceMotion ? { duration: 0.2 } : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-golden text-ink shadow-[0_0_40px_rgb(255_211_77/0.9)] ring-4 ring-white">
            <Ticket size={40} strokeWidth={2.5} />
          </span>
          <span className="rounded bg-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-golden">Prioritaire</span>
          <span className="h-1 w-16 overflow-hidden rounded bg-ink/40">
            <span className="block h-full bg-golden" style={{ width: `${remaining * 100}%` }} />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
