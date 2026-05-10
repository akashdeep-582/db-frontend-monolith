import { useState } from 'react'
import { Search, Users } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner/spinner'
import { ContentLayout } from '@/components/layouts/content-layout'
import { AdminUserRow } from '@/features/admin/components/admin-user-row'
import { useAdminUsers } from '@/features/admin/api'

export default function AdminUsersPage() {
  const { data: users, isLoading } = useAdminUsers()
  const [search, setSearch] = useState('')

  const filtered = users?.filter(
    (u) =>
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ContentLayout title="Users">
      <div className="space-y-4 max-w-4xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white"
          />
        </div>

        {isLoading && (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        )}
        {!isLoading && filtered && (
          <>
            <p className="text-sm text-gray-500">{filtered.length} users</p>
            {filtered.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No users found.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((user) => (
                  <AdminUserRow key={user.id} user={user} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </ContentLayout>
  )
}
