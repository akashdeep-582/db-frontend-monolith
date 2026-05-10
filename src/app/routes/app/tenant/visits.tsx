import { Calendar } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner/spinner'
import { ContentLayout } from '@/components/layouts/content-layout'
import { VisitCard } from '@/features/visits/components/visit-card'
import { useVisits } from '@/features/visits/api'
import { Link } from 'react-router-dom'
import { paths } from '@/config/paths'

export default function VisitsPage() {
  const { data: visits, isLoading } = useVisits()

  return (
    <ContentLayout title="My Visits">
      {isLoading && (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      )}
      {!isLoading && visits && (
        <>
          {visits.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-gray-700 font-medium">No visit requests yet</h3>
              <p className="text-sm text-gray-500 mt-1">
                Browse properties and schedule visits with owners.
              </p>
              <Link
                to={paths.app.tenant.browse.getHref()}
                className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Browse Properties
              </Link>
            </div>
          ) : (
            <div className="space-y-3 max-w-2xl">
              {visits.map((visit) => (
                <VisitCard key={visit.id} visit={visit} />
              ))}
            </div>
          )}
        </>
      )}
    </ContentLayout>
  )
}
