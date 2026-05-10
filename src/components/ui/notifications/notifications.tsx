import { useNotificationsStore } from './notifications-store'
import { NotificationItem } from './notification'

export function Notifications() {
  const notifications = useNotificationsStore((s) => s.notifications)

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {notifications.map((n) => (
        <NotificationItem key={n.id} notification={n} />
      ))}
    </div>
  )
}
