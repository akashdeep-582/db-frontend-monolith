import { CheckCircle, XCircle, Clock, Building2, MapPin } from 'lucide-react'
import { useUpdatePropertyStatus } from '../api'
import { useNotificationsStore } from '@/components/ui/notifications/notifications-store'
import { Button } from '@/components/ui/button/button'
import { formatPrice } from '@/utils/format'
import { cn } from '@/utils/cn'
import type { AdminProperty } from '../types'

const statusConfig = {
  pending: { label: 'Pending', className: 'bg-yellow-50 text-yellow-700' },
  approved: { label: 'Approved', className: 'bg-green-50 text-green-700' },
  rejected: { label: 'Rejected', className: 'bg-red-50 text-red-700' },
}

interface AdminPropertyRowProps {
  property: AdminProperty
}

export function AdminPropertyRow({ property }: AdminPropertyRowProps) {
  const updateStatus = useUpdatePropertyStatus()
  const addNotification = useNotificationsStore((s) => s.addNotification)

  const handleApprove = async () => {
    try {
      await updateStatus.mutateAsync({ id: property.id, status: 'approved' })
      addNotification({ type: 'success', title: 'Property approved' })
    } catch {
      addNotification({ type: 'error', title: 'Failed to update status' })
    }
  }

  const handleReject = async () => {
    try {
      await updateStatus.mutateAsync({ id: property.id, status: 'rejected' })
      addNotification({ type: 'info', title: 'Property rejected' })
    } catch {
      addNotification({ type: 'error', title: 'Failed to update status' })
    }
  }

  const config = statusConfig[property.status]

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="flex">
        {property.primaryImage ? (
          <img
            src={property.primaryImage}
            alt={property.title}
            className="w-28 h-28 object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-28 h-28 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0">
            <Building2 className="h-8 w-8 text-gray-300" />
          </div>
        )}
        <div className="flex-1 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900">{property.title}</h3>
              <div className="flex items-center gap-1 text-sm text-gray-500 mt-0.5">
                <MapPin className="h-3.5 w-3.5" />
                {property.locality}, {property.city}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Owner: <span className="font-medium">{property.ownerName}</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={cn('text-xs font-medium px-2 py-1 rounded-full', config.className)}>
                {config.label}
              </span>
              <span className="text-sm font-bold text-blue-600">{formatPrice(property.price)}</span>
            </div>
          </div>
          {property.status === 'pending' && (
            <div className="mt-3 flex gap-2 justify-end">
              <Button
                variant="primary"
                size="sm"
                onClick={handleApprove}
                loading={updateStatus.isPending}
              >
                <CheckCircle className="h-4 w-4" />
                Approve
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleReject}
                loading={updateStatus.isPending}
              >
                <XCircle className="h-4 w-4" />
                Reject
              </Button>
            </div>
          )}
          {property.status !== 'pending' && (
            <div className="mt-3 flex gap-2 justify-end">
              {property.status === 'approved' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleReject}
                  loading={updateStatus.isPending}
                >
                  <XCircle className="h-4 w-4" />
                  Reject
                </Button>
              )}
              {property.status === 'rejected' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleApprove}
                  loading={updateStatus.isPending}
                >
                  <CheckCircle className="h-4 w-4" />
                  Approve
                </Button>
              )}
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Clock className="h-3.5 w-3.5" />
                Reviewed
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
