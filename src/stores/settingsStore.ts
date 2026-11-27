import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { NumberNotation } from '../utils/bigNumber'

export type TextScale = 'normal' | 'large'

export interface Settings {
  notation: NumberNotation
  musicVolume: number
  sfxVolume: number
  reduceMotion: boolean
  textScale: TextScale
  highContrast: boolean
}

interface SettingsStore extends Settings {
  update: (patch: Partial<Settings>) => void
}

export const DEFAULT_SETTINGS: Settings = {
  notation: 'named',
  musicVolume: 0.6,
  sfxVolume: 0.8,
  reduceMotion: false,
  textScale: 'normal',
  highContrast: false,
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      update: (patch) => set(patch),
    }),
    { name: 'tampon.settings', version: 1 },
  ),
)
