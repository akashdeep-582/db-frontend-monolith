import { MapPin, Calendar, Clock, CheckCircle, XCircle, Clock3 } from 'lucide-react'
import { cn } from '@/utils/cn'
import { formatDate } from '@/utils/format'
import type { Visit } from '../types'

const statusConfig = {
  pending: {
    icon: Clock3,
    label: 'Pending',
    className: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    iconColor: 'text-yellow-500',
  },
  approved: {
    icon: CheckCircle,
    label: 'Approved',
    className: 'bg-green-50 text-green-700 border-green-200',
    iconColor: 'text-green-500',
  },
  rejected: {
    icon: XCircle,
    label: 'Rejected',
    className: 'bg-red-50 text-red-700 border-red-200',
    iconColor: 'text-red-500',
  },
}

interface VisitCardProps {
  visit: Visit
}

export function VisitCard({ visit }: VisitCardProps) {
  const config = statusConfig[visit.status]
  const Icon = config.icon

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-gray-900">{visit.propertyTitle}</h3>
          <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
            <MapPin className="h-3.5 w-3.5" />
            <span>
              {visit.locality}, {visit.city}
            </span>
          </div>
        </div>
        <span
          className={cn(
            'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full border',
            config.className
          )}
        >
          <Icon className={cn('h-3.5 w-3.5', config.iconColor)} />
          {config.label}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
        <span className="flex items-center gap-1">
          <Calendar className="h-4 w-4" />
          {formatDate(visit.requestedDate)}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          {visit.requestedTime}
        </span>
      </div>
      {visit.message && (
        <p className="mt-2 text-sm text-gray-600 italic">"{visit.message}"</p>
      )}
      {visit.status === 'rejected' && visit.rejectionReason && (
        <div className="mt-2 p-2 bg-red-50 rounded-lg">
          <p className="text-sm text-red-700">
            <span className="font-medium">Rejection reason: </span>
            {visit.rejectionReason}
          </p>
        </div>
      )}
    </div>
  )
}
