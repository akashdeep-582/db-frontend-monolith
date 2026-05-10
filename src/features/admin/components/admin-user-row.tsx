import { UserCheck, UserX } from 'lucide-react'
import { useUpdateUserStatus } from '../api'
import { useNotificationsStore } from '@/components/ui/notifications/notifications-store'
import { Button } from '@/components/ui/button/button'
import { formatDate } from '@/utils/format'
import { cn } from '@/utils/cn'
import type { AdminUser } from '../types'

const roleBadgeColors: Record<string, string> = {
  tenant: 'bg-green-100 text-green-700',
  owner: 'bg-purple-100 text-purple-700',
  admin: 'bg-red-100 text-red-700',
}

interface AdminUserRowProps {
  user: AdminUser
}

export function AdminUserRow({ user }: AdminUserRowProps) {
  const updateStatus = useUpdateUserStatus()
  const addNotification = useNotificationsStore((s) => s.addNotification)

  const handleToggle = async () => {
    const newStatus = user.status === 'active' ? 'inactive' : 'active'
    try {
      await updateStatus.mutateAsync({ id: user.id, status: newStatus })
      addNotification({
        type: 'success',
        title: `User ${newStatus === 'active' ? 'activated' : 'deactivated'}`,
      })
    } catch {
      addNotification({ type: 'error', title: 'Failed to update user status' })
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center flex-shrink-0">
        <span className="text-sm font-bold text-blue-600">
          {user.fullName.charAt(0).toUpperCase()}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-900 truncate">{user.fullName}</span>
          <span
            className={cn(
              'text-xs px-2 py-0.5 rounded-full font-medium capitalize',
              roleBadgeColors[user.role] ?? 'bg-gray-100 text-gray-700'
            )}
          >
            {user.role}
          </span>
        </div>
        <p className="text-sm text-gray-500 truncate">{user.email}</p>
        <p className="text-xs text-gray-400">Joined {formatDate(user.createdAt)}</p>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <span
          className={cn(
            'text-xs font-medium px-2 py-1 rounded-full',
            user.status === 'active'
              ? 'bg-green-50 text-green-700'
              : 'bg-gray-100 text-gray-500'
          )}
        >
          {user.status === 'active' ? 'Active' : 'Inactive'}
        </span>
        <Button
          variant={user.status === 'active' ? 'outline' : 'primary'}
          size="sm"
          onClick={handleToggle}
          loading={updateStatus.isPending}
        >
          {user.status === 'active' ? (
            <>
              <UserX className="h-4 w-4" />
              Deactivate
            </>
          ) : (
            <>
              <UserCheck className="h-4 w-4" />
              Activate
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
