import { BALANCE } from '../data/balance'
import { useGameStore } from '../stores/gameStore'
import { useNotificationStore } from '../stores/notificationStore'
import { loadGame, saveGame } from './saveService'
import type { StorageLike } from './saveService'

const MAX_CATCH_UP_SECONDS = BALANCE.offlineMaxHours * 3600

export function bootGame(storage: StorageLike): void {
  const result = loadGame(storage)
  const notify = useNotificationStore.getState().push
  if (result.status === 'loaded') {
    useGameStore.getState().hydrate(result.state)
    if (result.source === 'backup') {
      notify({ kind: 'warning', title: 'Sauvegarde restaurée', body: 'La dernière sauvegarde était illisible, la précédente a été chargée.' })
    }
  } else if (result.status === 'corrupted') {
    notify({ kind: 'warning', title: 'Sauvegarde illisible', body: 'Impossible de lire la sauvegarde, une nouvelle partie commence.' })
  }
}

export function persistGame(storage: StorageLike): boolean {
  return saveGame(storage, useGameStore.getState().game)
}

export function startGameLoop(storage: StorageLike): () => void {
  let last = performance.now()

  const tickHandle = window.setInterval(() => {
    const now = performance.now()
    const elapsed = Math.min((now - last) / 1000, MAX_CATCH_UP_SECONDS)
    last = now
    useGameStore.getState().tick(elapsed)
  }, BALANCE.tickIntervalMs)

  const saveHandle = window.setInterval(() => persistGame(storage), BALANCE.autosaveIntervalMs)

  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') persistGame(storage)
  }
  const onPageHide = () => persistGame(storage)

  document.addEventListener('visibilitychange', onVisibilityChange)
  window.addEventListener('pagehide', onPageHide)

  return () => {
    window.clearInterval(tickHandle)
    window.clearInterval(saveHandle)
    document.removeEventListener('visibilitychange', onVisibilityChange)
    window.removeEventListener('pagehide', onPageHide)
    persistGame(storage)
  }
}
