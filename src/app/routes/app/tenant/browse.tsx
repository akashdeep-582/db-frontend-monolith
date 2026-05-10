import { useState } from 'react'
import { Spinner } from '@/components/ui/spinner/spinner'
import { ContentLayout } from '@/components/layouts/content-layout'
import { PropertyCard } from '@/features/properties/components/property-card'
import { PropertyFiltersPanel } from '@/features/properties/components/property-filters'
import { WishlistButton } from '@/features/wishlist/components/wishlist-button'
import { useProperties } from '@/features/properties/api'
import type { PropertyFilters } from '@/features/properties/types'

export default function BrowsePage() {
  const [filters, setFilters] = useState<PropertyFilters>({})
  const { data: properties, isLoading, error } = useProperties(filters)

  return (
    <ContentLayout title="Browse Properties">
      <div className="space-y-6">
        <PropertyFiltersPanel onApply={setFilters} />
        {isLoading && (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        )}
        {error && (
          <div className="text-center py-16">
            <p className="text-red-600">Failed to load properties. Please try again.</p>
          </div>
        )}
        {!isLoading && !error && properties && (
          <>
            <p className="text-sm text-gray-500">
              {properties.length} {properties.length === 1 ? 'property' : 'properties'} found
            </p>
            {properties.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <p className="text-gray-500">No properties match your filters.</p>
                <p className="text-sm text-gray-400 mt-1">Try adjusting your search criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {properties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    action={<WishlistButton propertyId={property.id} />}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </ContentLayout>
  )
}
