import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { useAuthStore } from '@/features/auth/store'
import { paths } from '@/config/paths'
import type { Role } from '@/features/auth/types'

const defaultRoutes: Record<Role, string> = {
  tenant: paths.app.tenant.browse.getHref(),
  owner: paths.app.owner.dashboard.getHref(),
  admin: paths.app.admin.listings.getHref(),
}

const roleAllowedPrefixes: Record<Role, string[]> = {
  tenant: ['/app/tenant'],
  owner: ['/app/owner'],
  admin: ['/app/admin'],
}

export default function AppRoot() {
  const { token, role } = useAuthStore()
  const location = useLocation()

  if (!token || !role) {
    return <Navigate to={paths.auth.login.getHref()} replace />
  }

  const allowedPrefixes = roleAllowedPrefixes[role]
  const isAllowed = allowedPrefixes.some((prefix) => location.pathname.startsWith(prefix))

  if (!isAllowed && location.pathname !== '/app') {
    return <Navigate to={defaultRoutes[role]} replace />
  }

  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  )
}
