import { Lock } from 'lucide-react'
import { Modal } from '../../../components/Modal'
import { useGameStore } from '../../../stores/gameStore'
import { useSettingsStore } from '../../../stores/settingsStore'
import { ACHIEVEMENTS } from '../../../data/achievements'
import { BALANCE } from '../../../data/balance'
import { formatBig } from '../../../utils/bigNumber'

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  return hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`
}

export function AchievementsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const game = useGameStore((state) => state.game)
  const notation = useSettingsStore((state) => state.notation)
  const unlocked = new Set(game.achievements)

  const stats = [
    { label: 'Visas délivrés (total)', value: formatBig(game.totalVisasLifetime, notation) },
    { label: 'Coups de tampon', value: game.stats.clicks.toLocaleString('fr-FR') },
    { label: 'Tampons parfaits', value: game.stats.perfectStamps.toLocaleString('fr-FR') },
    { label: 'Usagers servis', value: game.stats.visitorsServed.toLocaleString('fr-FR') },
    { label: 'Meilleur combo', value: `×${game.stats.bestCombo}` },
    { label: 'Temps de service', value: formatDuration(game.stats.playTimeSeconds) },
  ]

  return (
    <Modal open={open} onClose={onClose} title="Dossier de carrière" width="max-w-3xl">
      <dl className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-sm bg-ink/5 p-3">
            <dt className="text-[10px] font-bold uppercase tracking-widest text-ink-soft">{stat.label}</dt>
            <dd className="font-display text-xl text-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mb-3 text-sm text-ink-soft">
        Chaque succès augmente toute la production de {BALANCE.achievementProductionBonus * 100} % (« moral du service »).
      </p>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {ACHIEVEMENTS.map((achievement) => {
          const done = unlocked.has(achievement.id)
          const secret = achievement.hidden && !done
          return (
            <li
              key={achievement.id}
              className={`flex items-start gap-3 rounded-sm border-2 p-3 ${done ? 'border-stamp/60 bg-white' : 'border-ink/15 bg-ink/5 text-ink-soft'}`}
            >
              <span
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-display text-xs ${
                  done ? 'rotate-[-8deg] border-stamp text-stamp' : 'border-ink/30'
                }`}
              >
                {done ? 'VU' : <Lock size={14} />}
              </span>
              <div>
                <p className="font-display text-sm text-ink">{secret ? '???' : achievement.name}</p>
                <p className="text-xs">{secret ? 'Succès secret.' : achievement.description}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Modal>
  )
}
