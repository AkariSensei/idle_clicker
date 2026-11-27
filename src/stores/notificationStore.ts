import { create } from 'zustand'

export type NotificationKind = 'achievement' | 'golden' | 'info' | 'warning'

export interface GameNotification {
  id: number
  kind: NotificationKind
  title: string
  body?: string
}

interface NotificationStore {
  notifications: GameNotification[]
  push: (notification: Omit<GameNotification, 'id'>) => void
  dismiss: (id: number) => void
}

let nextId = 1
const MAX_VISIBLE = 4

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  push: (notification) =>
    set((state) => ({ notifications: [...state.notifications, { ...notification, id: nextId++ }].slice(-MAX_VISIBLE) })),
  dismiss: (id) => set((state) => ({ notifications: state.notifications.filter((notification) => notification.id !== id) })),
}))
