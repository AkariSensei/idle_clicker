import { Award, Settings } from 'lucide-react'
import { useGameStore } from '../stores/gameStore'
import { useSettingsStore } from '../stores/settingsStore'
import { AnimatedNumber } from '../components/AnimatedNumber'
import { formatBig } from '../utils/bigNumber'
import { ACHIEVEMENTS } from '../data/achievements'

interface TopBarProps {
  onOpenAchievements: () => void
  onOpenSettings: () => void
}

export function TopBar({ onOpenAchievements, onOpenSettings }: TopBarProps) {
  const visas = useGameStore((state) => state.game.visas)
  const production = useGameStore((state) => state.production)
  const achievementCount = useGameStore((state) => state.game.achievements.length)
  const notation = useSettingsStore((state) => state.notation)

  return (
    <header className="relative z-20 flex items-center justify-between gap-6 border-b-4 border-black/40 bg-ink px-6 py-3 text-paper shadow-lg">
      <h1 className="font-display text-3xl tracking-wider text-stamp drop-shadow-[0_2px_0_rgb(0_0_0/0.5)]">TAMPON !</h1>

      <div className="flex flex-col items-center" aria-live="off">
        <div className="flex items-baseline gap-2">
          <AnimatedNumber value={visas} className="font-display text-4xl tabular-nums text-paper" />
          <span className="text-sm font-bold uppercase tracking-widest text-brass-light">Visas</span>
        </div>
        <span className="text-sm text-paper/70">{formatBig(production, notation)} par seconde</span>
      </div>

      <nav className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenAchievements}
          className="flex items-center gap-2 rounded px-3 py-2 text-sm font-bold uppercase tracking-wider hover:bg-white/10"
        >
          <Award size={18} />
          <span>
            {achievementCount}/{ACHIEVEMENTS.length}
          </span>
        </button>
        <button type="button" onClick={onOpenSettings} aria-label="Paramètres" className="rounded p-2 hover:bg-white/10">
          <Settings size={20} />
        </button>
      </nav>
    </header>
  )
}
