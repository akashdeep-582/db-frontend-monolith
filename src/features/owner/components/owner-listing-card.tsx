import { useState } from 'react'
import { Trash2, MapPin, Building2, Clock, CheckCircle, XCircle } from 'lucide-react'
import { useDeleteProperty } from '../api'
import { getApiError, formatPrice } from '@/utils/format'
import { useNotificationsStore } from '@/components/ui/notifications/notifications-store'
import { Button } from '@/components/ui/button/button'
import { ConfirmationDialog } from '@/components/ui/dialog/confirmation-dialog/confirmation-dialog'
import { cn } from '@/utils/cn'
import type { OwnerProperty } from '../types'

const statusConfig = {
  pending: {
    icon: Clock,
    label: 'Pending Review',
    className: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  },
  approved: {
    icon: CheckCircle,
    label: 'Approved',
    className: 'bg-green-50 text-green-700 border-green-200',
  },
  rejected: {
    icon: XCircle,
    label: 'Rejected',
    className: 'bg-red-50 text-red-700 border-red-200',
  },
}

interface OwnerListingCardProps {
  property: OwnerProperty
}

export function OwnerListingCard({ property }: OwnerListingCardProps) {
  const deleteProperty = useDeleteProperty()
  const addNotification = useNotificationsStore((s) => s.addNotification)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const config = statusConfig[property.status]
  const Icon = config.icon

  const handleDelete = async () => {
    try {
      await deleteProperty.mutateAsync(property.id)
      addNotification({ type: 'success', title: 'Property deleted' })
      setIsDialogOpen(false)
    } catch (err) {
      addNotification({ type: 'error', title: getApiError(err) })
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="flex">
        {property.primaryImage ? (
          <img
            src={property.primaryImage}
            alt={property.title}
            className="w-32 h-32 object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center flex-shrink-0">
            <Building2 className="h-8 w-8 text-blue-300" />
          </div>
        )}
        <div className="flex-1 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900">{property.title}</h3>
              <div className="flex items-center gap-1 mt-0.5 text-sm text-gray-500">
                <MapPin className="h-3.5 w-3.5" />
                <span>
                  {property.locality}, {property.city}
                </span>
              </div>
            </div>
            <span
              className={cn(
                'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full border flex-shrink-0',
                config.className
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {config.label}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-3">
            <span className="text-sm font-bold text-blue-600">{formatPrice(property.price)}</span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
              {property.type}
            </span>
          </div>
          <div className="mt-3 flex justify-end">
            <ConfirmationDialog
              title="Delete listing"
              body="Are you sure you want to delete this listing? This action cannot be undone."
              onConfirm={handleDelete}
              isPending={deleteProperty.isPending}
              isOpen={isDialogOpen}
              onOpenChange={setIsDialogOpen}
              trigger={
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setIsDialogOpen(true)}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </div>
  )
}
