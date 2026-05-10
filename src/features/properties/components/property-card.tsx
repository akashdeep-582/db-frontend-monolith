import { MapPin, Building2, Sofa } from 'lucide-react'
import { Link } from 'react-router-dom'
import { paths } from '@/config/paths'
import { formatPrice } from '@/utils/format'
import type { Property } from '../types'

interface PropertyCardProps {
  property: Property
  action?: React.ReactNode
}

const furnishedLabels = {
  furnished: 'Furnished',
  semi: 'Semi-Furnished',
  unfurnished: 'Unfurnished',
}

export function PropertyCard({ property, action }: PropertyCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative">
        {property.primaryImage ? (
          <img
            src={property.primaryImage}
            alt={property.title}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <Building2 className="h-12 w-12 text-blue-300" />
          </div>
        )}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-semibold px-2 py-1 rounded-full text-blue-700">
          {property.type}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={paths.app.tenant.propertyDetail.getHref(property.id)}
            className="text-base font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1"
          >
            {property.title}
          </Link>
          {action}
        </div>
        <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
          <span className="truncate">
            {property.locality}, {property.city}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            <Sofa className="h-3 w-3" />
            {furnishedLabels[property.furnished]}
          </span>
          {property.areaSqft && (
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              {property.areaSqft} sqft
            </span>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-blue-600">{formatPrice(property.price)}</span>
        </div>
      </div>
    </div>
  )
}
