import { Link } from 'react-router-dom'
import { PlusSquare, List, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react'
import { useMyListings } from '@/features/owner/api'
import { useAuthStore } from '@/features/auth/store'
import { ContentLayout } from '@/components/layouts/content-layout'
import { Spinner } from '@/components/ui/spinner/spinner'
import { Button } from '@/components/ui/button/button'
import { paths } from '@/config/paths'

export default function OwnerDashboardPage() {
  const { user } = useAuthStore()
  const { data: listings, isLoading } = useMyListings()

  const stats = listings
    ? {
        total: listings.length,
        pending: listings.filter((l) => l.status === 'pending').length,
        approved: listings.filter((l) => l.status === 'approved').length,
        rejected: listings.filter((l) => l.status === 'rejected').length,
      }
    : null

  return (
    <ContentLayout
      title={`Welcome back, ${user?.name ?? 'Owner'}`}
      action={
        <Link to={paths.app.owner.post.getHref()}>
          <Button variant="primary">
            <PlusSquare className="h-4 w-4" />
            Post Property
          </Button>
        </Link>
      }
    >
      <div className="space-y-6">
        {isLoading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Total Listings',
                  value: stats?.total ?? 0,
                  icon: TrendingUp,
                  color: 'bg-blue-50 text-blue-600',
                },
                {
                  label: 'Pending Review',
                  value: stats?.pending ?? 0,
                  icon: Clock,
                  color: 'bg-yellow-50 text-yellow-600',
                },
                {
                  label: 'Approved',
                  value: stats?.approved ?? 0,
                  icon: CheckCircle,
                  color: 'bg-green-50 text-green-600',
                },
                {
                  label: 'Rejected',
                  value: stats?.rejected ?? 0,
                  icon: XCircle,
                  color: 'bg-red-50 text-red-600',
                },
              ].map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="bg-white rounded-xl border border-gray-200 p-5"
                  >
                    <div className={`inline-flex p-2 rounded-lg ${stat.color} mb-3`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
                  </div>
                )
              })}
            </div>

            {/* Quick Links */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                to={paths.app.owner.post.getHref()}
                className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white hover:opacity-90 transition-opacity"
              >
                <PlusSquare className="h-8 w-8 mb-3" />
                <h3 className="text-lg font-semibold">Post a Property</h3>
                <p className="text-sm text-blue-100 mt-1">
                  List your property and start receiving enquiries
                </p>
              </Link>
              <Link
                to={paths.app.owner.listings.getHref()}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <List className="h-8 w-8 text-gray-500 mb-3" />
                <h3 className="text-lg font-semibold text-gray-900">My Listings</h3>
                <p className="text-sm text-gray-500 mt-1">
                  View and manage all your property listings
                </p>
              </Link>
            </div>
          </>
        )}
      </div>
    </ContentLayout>
  )
}
