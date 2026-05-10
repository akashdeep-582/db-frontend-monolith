import { useState } from 'react'
import { Spinner } from '@/components/ui/spinner/spinner'
import { ContentLayout } from '@/components/layouts/content-layout'
import { AdminPropertyRow } from '@/features/admin/components/admin-property-row'
import { useAdminProperties } from '@/features/admin/api'
import type { PropertyStatus } from '@/features/properties/types'

const statusFilters: { label: string; value: PropertyStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Approved', value: 'approved' },
  { label: 'Rejected', value: 'rejected' },
]

export default function AdminListingsPage() {
  const { data: properties, isLoading } = useAdminProperties()
  const [filter, setFilter] = useState<PropertyStatus | 'all'>('all')

  const filtered = properties?.filter((p) => filter === 'all' || p.status === filter)

  return (
    <ContentLayout title="Property Listings">
      <div className="space-y-4">
        {/* Filter tabs */}
        <div className="flex gap-2 bg-white rounded-xl border border-gray-200 p-1 w-fit">
          {statusFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === f.value
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {f.label}
              {properties && (
                <span className="ml-1.5 text-xs opacity-75">
                  ({f.value === 'all' ? properties.length : properties.filter((p) => p.status === f.value).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {isLoading && (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        )}
        {!isLoading && filtered && (
          <>
            {filtered.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <p className="text-gray-500">No properties in this category.</p>
              </div>
            ) : (
              <div className="space-y-3 max-w-4xl">
                {filtered.map((property) => (
                  <AdminPropertyRow key={property.id} property={property} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </ContentLayout>
  )
}
