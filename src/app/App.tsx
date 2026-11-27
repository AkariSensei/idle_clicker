import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { useGameLoop } from '../hooks/useGameLoop'
import { useSettingsStore } from '../stores/settingsStore'
import { useNotificationStore } from '../stores/notificationStore'
import { onGameEvent } from '../services/eventBus'
import { formatBig } from '../utils/bigNumber'
import { TopBar } from './TopBar'
import { NotificationStack } from './NotificationStack'
import { OfflineReportModal } from './OfflineReportModal'
import { Guichet } from '../features/gameplay/components/Guichet'
import { Shop } from '../features/upgrades/components/Shop'
import { AchievementsModal } from '../features/achievements/components/AchievementsModal'
import { SettingsModal } from '../features/settings/components/SettingsModal'
import { DebugPanel } from '../features/debug/DebugPanel'

function useGameNotifications() {
  const push = useNotificationStore((state) => state.push)
  useEffect(() => {
    const offAchievement = onGameEvent('achievement', ({ achievement }) =>
      push({ kind: 'achievement', title: achievement.name, body: achievement.description }),
    )
    const offGolden = onGameEvent('golden', ({ reward }) =>
      push({ kind: 'golden', title: 'Usager prioritaire servi', body: `+${formatBig(reward, useSettingsStore.getState().notation)} Visas` }),
    )
    const offReform = onGameEvent('reform', ({ circulaires }) =>
      push({ kind: 'info', title: 'Réforme adoptée', body: `+${formatBig(circulaires)} Circulaires. Le service repart de zéro.` }),
    )
    return () => {
      offAchievement()
      offGolden()
      offReform()
    }
  }, [push])
}

function useAccessibilityClasses() {
  const textScale = useSettingsStore((state) => state.textScale)
  const highContrast = useSettingsStore((state) => state.highContrast)
  useEffect(() => {
    document.documentElement.classList.toggle('text-large', textScale === 'large')
    document.documentElement.classList.toggle('high-contrast', highContrast)
  }, [textScale, highContrast])
}

export function App() {
  useGameLoop()
  useGameNotifications()
  useAccessibilityClasses()
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)
  const [achievementsOpen, setAchievementsOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
      <div className="flex h-screen flex-col">
        <TopBar onOpenAchievements={() => setAchievementsOpen(true)} onOpenSettings={() => setSettingsOpen(true)} />
        <main className="flex min-h-0 flex-1">
          <Guichet />
          <Shop />
        </main>
      </div>
      <NotificationStack />
      <OfflineReportModal />
      <AchievementsModal open={achievementsOpen} onClose={() => setAchievementsOpen(false)} />
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <DebugPanel />
    </MotionConfig>
  )
}
