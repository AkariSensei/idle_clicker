import { useEffect } from 'react'
import { bootGame, startGameLoop } from '../services/gameLoop'
import { getBrowserStorage, isPersistentStorageAvailable } from '../services/saveService'
import { useNotificationStore } from '../stores/notificationStore'

let booted = false

export function useGameLoop(): void {
  useEffect(() => {
    const storage = getBrowserStorage()
    if (!booted) {
      bootGame(storage)
      if (!isPersistentStorageAvailable()) {
        useNotificationStore.getState().push({
          kind: 'warning',
          title: 'Sauvegarde indisponible',
          body: 'Ce navigateur bloque le stockage local : la partie ne sera pas conservée après fermeture. Pensez à exporter votre sauvegarde.',
        })
      }
      booted = true
    }
    return startGameLoop(storage)
  }, [])
}
