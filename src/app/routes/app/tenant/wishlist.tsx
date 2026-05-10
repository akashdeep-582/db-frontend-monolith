import { Heart, MapPin, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Spinner } from '@/components/ui/spinner/spinner'
import { ContentLayout } from '@/components/layouts/content-layout'
import { useWishlist, useRemoveFromWishlist } from '@/features/wishlist/api'
import { useNotificationsStore } from '@/components/ui/notifications/notifications-store'
import { formatPrice } from '@/utils/format'
import { paths } from '@/config/paths'

export default function WishlistPage() {
  const { data: items, isLoading } = useWishlist()
  const removeMutation = useRemoveFromWishlist()
  const addNotification = useNotificationsStore((s) => s.addNotification)

  const handleRemove = async (propertyId: string) => {
    try {
      await removeMutation.mutateAsync(propertyId)
      addNotification({ type: 'success', title: 'Removed from wishlist' })
    } catch {
      addNotification({ type: 'error', title: 'Failed to remove from wishlist' })
    }
  }

  return (
    <ContentLayout title="My Wishlist">
      {isLoading && (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      )}
      {!isLoading && items && (
        <>
          {items.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
              <Heart className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-gray-700 font-medium">Your wishlist is empty</h3>
              <p className="text-sm text-gray-500 mt-1">
                Browse properties and save your favourites here.
              </p>
              <Link
                to={paths.app.tenant.browse.getHref()}
                className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Browse Properties
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  {item.primaryImage ? (
                    <img
                      src={item.primaryImage}
                      alt={item.title}
                      className="w-full h-40 object-cover"
                    />
                  ) : (
                    <div className="w-full h-40 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                      <Building2 className="h-10 w-10 text-blue-300" />
                    </div>
                  )}
                  <div className="p-4">
                    <Link
                      to={paths.app.tenant.propertyDetail.getHref(item.propertyId)}
                      className="font-semibold text-gray-900 hover:text-blue-600 transition-colors block truncate"
                    >
                      {item.title}
                    </Link>
                    <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                      <MapPin className="h-3.5 w-3.5" />
                      <span className="truncate">
                        {item.locality}, {item.city}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-base font-bold text-blue-600">
                        {formatPrice(item.price)}
                      </span>
                      <button
                        onClick={() => handleRemove(item.propertyId)}
                        disabled={removeMutation.isPending}
                        className="text-sm text-red-500 hover:text-red-700 disabled:opacity-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </ContentLayout>
  )
}
