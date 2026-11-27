import { useEffect } from 'react'
import { bootGame, startGameLoop } from '../services/gameLoop'

let booted = false

export function useGameLoop(): void {
  useEffect(() => {
    if (!booted) {
      bootGame(window.localStorage)
      booted = true
    }
    return startGameLoop(window.localStorage)
  }, [])
}
