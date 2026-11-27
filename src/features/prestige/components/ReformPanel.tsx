import { useState } from 'react'
import { useGameStore } from '../../../stores/gameStore'
import { useSettingsStore } from '../../../stores/settingsStore'
import { formatBig } from '../../../utils/bigNumber'
import { BALANCE } from '../../../data/balance'
import { circulairesForReform } from '../prestigeService'

export function ReformPanel() {
  const game = useGameStore((state) => state.game)
  const reform = useGameStore((state) => state.reform)
  const notation = useSettingsStore((state) => state.notation)
  const [confirming, setConfirming] = useState(false)

  const gain = circulairesForReform(game)
  const bonusPercent = game.circulaires.mul(BALANCE.prestige.bonusPerCirculaire * 100)
  const ready = gain.gte(1)

  return (
    <div className="flex flex-col gap-3 text-ink">
      <div className="rounded-sm border-2 border-ink/30 bg-paper p-4">
        <h3 className="font-display text-xl uppercase">Réforme administrative</h3>
        <p className="mt-1 text-sm text-ink-soft">
          Dissoudre l’administration actuelle : Visas, personnel et améliorations sont perdus. En échange, le ministère vous accorde des
          Circulaires, qui augmentent définitivement toute la production de {BALANCE.prestige.bonusPerCirculaire * 100} % chacune.
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-sm bg-ink/5 p-3">
          <dt className="text-xs font-bold uppercase tracking-widest text-ink-soft">Circulaires</dt>
          <dd className="font-display text-2xl">{formatBig(game.circulaires, notation)}</dd>
        </div>
        <div className="rounded-sm bg-ink/5 p-3">
          <dt className="text-xs font-bold uppercase tracking-widest text-ink-soft">Bonus actuel</dt>
          <dd className="font-display text-2xl">+{formatBig(bonusPercent, notation)} %</dd>
        </div>
      </dl>
      <div className="rounded-sm border-2 border-dashed border-stamp/50 p-3 text-sm">
        {ready ? (
          <p>
            Une réforme maintenant rapporterait <strong className="text-stamp">{formatBig(gain, notation)} Circulaire{gain.gt(1) ? 's' : ''}</strong>.
          </p>
        ) : (
          <p>Il faut avoir délivré au moins {formatBig(BALANCE.prestige.minRunVisas, notation)} Visas pendant cette administration.</p>
        )}
      </div>
      {!confirming ? (
        <button
          type="button"
          disabled={!ready}
          onClick={() => setConfirming(true)}
          className="rounded-sm bg-stamp px-4 py-3 font-display uppercase tracking-wider text-paper shadow-md enabled:hover:bg-stamp-deep disabled:opacity-40"
        >
          Lancer la réforme
        </button>
      ) : (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              reform()
              setConfirming(false)
            }}
            className="flex-1 rounded-sm bg-stamp px-4 py-3 font-display uppercase text-paper hover:bg-stamp-deep"
          >
            Confirmer
          </button>
          <button type="button" onClick={() => setConfirming(false)} className="flex-1 rounded-sm bg-ink/10 px-4 py-3 font-bold uppercase hover:bg-ink/20">
            Annuler
          </button>
        </div>
      )}
    </div>
  )
}
