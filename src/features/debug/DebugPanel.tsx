import { useEffect, useState } from 'react'
import { useGameStore } from '../../stores/gameStore'
import { clearSave, getBrowserStorage } from '../../services/saveService'

const TIME_SCALES = [1, 10, 100] as const

export function DebugPanel() {
  const [open, setOpen] = useState(false)
  const debug = useGameStore((state) => state.debug)
  const timeScale = useGameStore((state) => state.timeScale)
  const reset = useGameStore((state) => state.reset)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'F1') {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!open) return null

  const actions: { label: string; run: () => void }[] = [
    { label: '+1 000 Visas', run: () => debug.addVisas(1e3) },
    { label: '+1 M Visas', run: () => debug.addVisas(1e6) },
    { label: '+1 Md Visas', run: () => debug.addVisas(1e9) },
    { label: 'Visas ×10', run: () => debug.multiplyVisas(10) },
    { label: '+10 de chaque personnel', run: () => debug.addStaff(10) },
    { label: 'Débloquer les améliorations', run: debug.unlockAllUpgrades },
    { label: 'Usager prioritaire', run: debug.spawnGolden },
    { label: 'Avancer d’1 h', run: () => debug.skipTime(3600) },
    {
      label: 'Effacer la sauvegarde',
      run: () => {
        clearSave(getBrowserStorage())
        reset()
      },
    },
  ]

  return (
    <div className="fixed right-4 top-20 z-50 w-72 rounded border-2 border-golden bg-black/90 p-3 font-mono text-xs text-golden shadow-2xl" role="dialog" aria-label="Menu debug">
      <p className="mb-2 font-bold uppercase tracking-widest">Debug (F1)</p>
      <div className="grid grid-cols-1 gap-1">
        {actions.map((action) => (
          <button key={action.label} type="button" onClick={action.run} className="rounded border border-golden/40 px-2 py-1 text-left hover:bg-golden/20">
            {action.label}
          </button>
        ))}
      </div>
      <p className="mb-1 mt-3 uppercase tracking-widest">Vitesse du temps</p>
      <div className="flex gap-1">
        {TIME_SCALES.map((scale) => (
          <button
            key={scale}
            type="button"
            onClick={() => debug.setTimeScale(scale)}
            className={`flex-1 rounded border px-2 py-1 ${timeScale === scale ? 'border-golden bg-golden text-black' : 'border-golden/40 hover:bg-golden/20'}`}
          >
            ×{scale}
          </button>
        ))}
      </div>
    </div>
  )
}
