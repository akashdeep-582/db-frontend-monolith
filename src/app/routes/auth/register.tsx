import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layouts/auth-layout'
import { RegisterForm } from '@/features/auth/components/register-form'
import { VerifyForm } from '@/features/auth/components/verify-form'
import { useAuthStore } from '@/features/auth/store'
import { paths } from '@/config/paths'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import type { Role } from '@/features/auth/types'

const defaultRoutes: Record<Role, string> = {
  tenant: paths.app.tenant.browse.getHref(),
  owner: paths.app.owner.dashboard.getHref(),
  admin: paths.app.admin.listings.getHref(),
}

type Step = 'register' | 'verify' | 'done'

export default function RegisterPage() {
  const { token, role } = useAuthStore()
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('register')
  const [email, setEmail] = useState('')

  if (token && role) {
    return <Navigate to={defaultRoutes[role]} replace />
  }

  if (step === 'register') {
    return (
      <AuthLayout
        title="Create account"
        subtitle="Join DropBroker as a tenant or property owner"
      >
        <RegisterForm
          onSuccess={(registeredEmail) => {
            setEmail(registeredEmail)
            setStep('verify')
          }}
          onSwitchToLogin={() => navigate(paths.auth.login.getHref())}
        />
      </AuthLayout>
    )
  }

  if (step === 'verify') {
    return (
      <AuthLayout title="Verify your email">
        <VerifyForm email={email} onSuccess={() => setStep('done')} />
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="You're all set!">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <p className="text-gray-600">
          Your email has been verified. You can now sign in to your account.
        </p>
        <Button
          variant="primary"
          block
          onClick={() => navigate(paths.auth.login.getHref())}
        >
          Sign in
        </Button>
      </div>
    </AuthLayout>
  )
}
