import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useNotificationStore } from '../stores/notificationStore'
import type { GameNotification } from '../stores/notificationStore'

const KIND_STYLE: Record<GameNotification['kind'], string> = {
  achievement: 'border-stamp',
  golden: 'border-golden',
  info: 'border-ink/40',
  warning: 'border-[#e8892b]',
}

const KIND_LABEL: Record<GameNotification['kind'], string> = {
  achievement: 'Succès',
  golden: 'Prioritaire',
  info: 'Information',
  warning: 'Attention',
}

function Toast({ notification }: { notification: GameNotification }) {
  const dismiss = useNotificationStore((state) => state.dismiss)
  useEffect(() => {
    const handle = window.setTimeout(() => dismiss(notification.id), 4500)
    return () => window.clearTimeout(handle)
  }, [notification.id, dismiss])

  return (
    <motion.li
      layout
      initial={{ x: -320, opacity: 0, rotate: -3 }}
      animate={{ x: 0, opacity: 1, rotate: 0 }}
      exit={{ x: -320, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      className={`paper-texture pointer-events-auto w-80 rounded-sm border-l-8 p-3 shadow-xl ${KIND_STYLE[notification.kind]}`}
    >
      <button type="button" className="w-full text-left" onClick={() => dismiss(notification.id)}>
        <p className="text-[10px] font-bold uppercase tracking-widest text-ink-soft">{KIND_LABEL[notification.kind]}</p>
        <p className="font-display text-base text-ink">{notification.title}</p>
        {notification.body && <p className="text-sm text-ink-soft">{notification.body}</p>}
      </button>
    </motion.li>
  )
}

export function NotificationStack() {
  const notifications = useNotificationStore((state) => state.notifications)
  return (
    <ol className="pointer-events-none fixed bottom-4 left-4 z-30 flex flex-col gap-2" aria-live="polite">
      <AnimatePresence>
        {notifications.map((notification) => (
          <Toast key={notification.id} notification={notification} />
        ))}
      </AnimatePresence>
    </ol>
  )
}
