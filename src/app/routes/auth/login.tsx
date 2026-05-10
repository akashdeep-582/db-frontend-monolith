import { Navigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layouts/auth-layout'
import { LoginForm } from '@/features/auth/components/login-form'
import { useAuthStore } from '@/features/auth/store'
import { paths } from '@/config/paths'
import type { Role } from '@/features/auth/types'

const defaultRoutes: Record<Role, string> = {
  tenant: paths.app.tenant.browse.getHref(),
  owner: paths.app.owner.dashboard.getHref(),
  admin: paths.app.admin.listings.getHref(),
}

export default function LoginPage() {
  const { token, role } = useAuthStore()

  if (token && role) {
    return <Navigate to={defaultRoutes[role]} replace />
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your DropBroker account"
    >
      <LoginForm />
    </AuthLayout>
  )
}
