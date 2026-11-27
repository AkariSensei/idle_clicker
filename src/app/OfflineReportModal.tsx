import { Modal } from '../components/Modal'
import { useGameStore } from '../stores/gameStore'
import { useSettingsStore } from '../stores/settingsStore'
import { formatBig } from '../utils/bigNumber'

function formatElapsed(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  if (hours === 0) return `${minutes} minute${minutes > 1 ? 's' : ''}`
  return `${hours} h ${minutes.toString().padStart(2, '0')}`
}

export function OfflineReportModal() {
  const report = useGameStore((state) => state.offlineReport)
  const dismiss = useGameStore((state) => state.dismissOfflineReport)
  const notation = useSettingsStore((state) => state.notation)

  return (
    <Modal open={report !== null} onClose={dismiss} title="Pendant votre absence">
      {report && (
        <div className="text-ink">
          <p>
            Vous avez quitté le guichet pendant <strong>{formatElapsed(report.elapsedSeconds)}</strong>. Le personnel a continué à tamponner à{' '}
            {Math.round(report.efficiency * 100)} % de sa cadence.
          </p>
          <p className="my-5 text-center font-display text-4xl text-stamp">+{formatBig(report.gain, notation)} Visas</p>
          {report.creditedSeconds < report.elapsedSeconds && (
            <p className="text-sm text-ink-soft">Le personnel s’arrête de travailler au bout de {formatElapsed(report.creditedSeconds)}.</p>
          )}
          <button type="button" onClick={dismiss} className="mt-4 w-full rounded-sm bg-ink px-4 py-3 font-display uppercase tracking-wider text-paper hover:bg-ink/80">
            Reprendre le service
          </button>
        </div>
      )}
    </Modal>
  )
}
