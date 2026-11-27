import { useState } from 'react'
import { Modal } from '../../../components/Modal'
import { useSettingsStore } from '../../../stores/settingsStore'
import { useGameStore } from '../../../stores/gameStore'
import { useNotificationStore } from '../../../stores/notificationStore'
import { clearSave, exportSave, getBrowserStorage, importSave } from '../../../services/saveService'

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-2">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5 accent-[var(--color-stamp)]" />
    </label>
  )
}

function Slider({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="flex items-center justify-between gap-4 py-2">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-40 accent-[var(--color-stamp)]"
        aria-valuetext={`${Math.round(value * 100)} %`}
      />
    </label>
  )
}

export function SettingsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const settings = useSettingsStore()
  const notify = useNotificationStore((state) => state.push)
  const [importText, setImportText] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  const toggleFullscreen = () => {
    const request = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
    request?.catch(() => notify({ kind: 'warning', title: 'Plein écran indisponible', body: 'Le navigateur a refusé le plein écran.' }))
  }

  const onExport = async () => {
    const code = exportSave(useGameStore.getState().game)
    try {
      await navigator.clipboard.writeText(code)
      notify({ kind: 'info', title: 'Sauvegarde copiée', body: 'Le code de sauvegarde est dans le presse-papiers.' })
    } catch {
      setImportText(code)
      notify({ kind: 'info', title: 'Sauvegarde exportée', body: 'Copiez le code affiché dans le champ.' })
    }
  }

  const onImport = () => {
    const state = importSave(importText)
    if (!state) {
      notify({ kind: 'warning', title: 'Import impossible', body: 'Ce code de sauvegarde est invalide ou corrompu.' })
      return
    }
    useGameStore.getState().hydrate(state)
    setImportText('')
    notify({ kind: 'info', title: 'Sauvegarde importée' })
  }

  const onReset = () => {
    clearSave(getBrowserStorage())
    useGameStore.getState().reset()
    setConfirmReset(false)
    onClose()
    notify({ kind: 'info', title: 'Nouvelle partie', body: 'Votre dossier a été archivé. Bienvenue au guichet.' })
  }

  return (
    <Modal open={open} onClose={onClose} title="Paramètres">
      <section className="divide-y divide-ink/10">
        <Slider label="Volume de la musique" value={settings.musicVolume} onChange={(musicVolume) => settings.update({ musicVolume })} />
        <Slider label="Volume des effets" value={settings.sfxVolume} onChange={(sfxVolume) => settings.update({ sfxVolume })} />
        <Toggle label="Réduire les animations" checked={settings.reduceMotion} onChange={(reduceMotion) => settings.update({ reduceMotion })} />
        <Toggle label="Texte agrandi" checked={settings.textScale === 'large'} onChange={(large) => settings.update({ textScale: large ? 'large' : 'normal' })} />
        <Toggle label="Contraste renforcé" checked={settings.highContrast} onChange={(highContrast) => settings.update({ highContrast })} />
        <Toggle
          label="Notation scientifique des nombres"
          checked={settings.notation === 'scientific'}
          onChange={(scientific) => settings.update({ notation: scientific ? 'scientific' : 'named' })}
        />
        <div className="py-2">
          <button type="button" onClick={toggleFullscreen} className="rounded-sm bg-ink/10 px-3 py-2 text-sm font-bold uppercase hover:bg-ink/20">
            Plein écran
          </button>
        </div>
      </section>

      <section className="mt-5 rounded-sm bg-ink/5 p-3">
        <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-ink-soft">Sauvegarde</h3>
        <div className="flex gap-2">
          <button type="button" onClick={onExport} className="rounded-sm bg-ink px-3 py-2 text-sm font-bold uppercase text-paper hover:bg-ink/80">
            Exporter
          </button>
          <button
            type="button"
            onClick={onImport}
            disabled={!importText.trim()}
            className="rounded-sm bg-ink/10 px-3 py-2 text-sm font-bold uppercase hover:bg-ink/20 disabled:opacity-40"
          >
            Importer
          </button>
        </div>
        <textarea
          value={importText}
          onChange={(event) => setImportText(event.target.value)}
          placeholder="Collez ici un code de sauvegarde"
          aria-label="Code de sauvegarde"
          className="mt-2 h-20 w-full resize-none rounded-sm border-2 border-ink/20 bg-white p-2 font-mono text-xs"
        />
      </section>

      <section className="mt-5 rounded-sm border-2 border-dashed border-stamp/50 p-3">
        <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-stamp">Zone dangereuse</h3>
        {!confirmReset ? (
          <button type="button" onClick={() => setConfirmReset(true)} className="rounded-sm bg-stamp px-3 py-2 text-sm font-bold uppercase text-paper">
            Réinitialiser la partie
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-ink">Tout effacer, y compris les succès ?</span>
            <button type="button" onClick={onReset} className="rounded-sm bg-stamp px-3 py-2 text-sm font-bold uppercase text-paper">
              Oui, tout effacer
            </button>
            <button type="button" onClick={() => setConfirmReset(false)} className="rounded-sm bg-ink/10 px-3 py-2 text-sm font-bold uppercase">
              Annuler
            </button>
          </div>
        )}
      </section>
    </Modal>
  )
}
