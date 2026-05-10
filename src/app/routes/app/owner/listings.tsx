import { Link } from 'react-router-dom'
import { PlusSquare, List } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner/spinner'
import { ContentLayout } from '@/components/layouts/content-layout'
import { OwnerListingCard } from '@/features/owner/components/owner-listing-card'
import { useMyListings } from '@/features/owner/api'
import { Button } from '@/components/ui/button/button'
import { paths } from '@/config/paths'

export default function OwnerListingsPage() {
  const { data: listings, isLoading } = useMyListings()

  return (
    <ContentLayout
      title="My Listings"
      action={
        <Link to={paths.app.owner.post.getHref()}>
          <Button variant="primary" size="sm">
            <PlusSquare className="h-4 w-4" />
            Post Property
          </Button>
        </Link>
      }
    >
      {isLoading && (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      )}
      {!isLoading && listings && (
        <>
          {listings.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
              <List className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-gray-700 font-medium">No listings yet</h3>
              <p className="text-sm text-gray-500 mt-1">Post your first property to get started.</p>
              <Link to={paths.app.owner.post.getHref()}>
                <Button variant="primary" className="mt-4">
                  <PlusSquare className="h-4 w-4" />
                  Post Property
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3 max-w-3xl">
              {listings.map((property) => (
                <OwnerListingCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </>
      )}
    </ContentLayout>
  )
}
