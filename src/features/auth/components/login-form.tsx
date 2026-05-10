import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '../api'
import { useAuthStore } from '../store'
import { paths } from '@/config/paths'
import { getApiError } from '@/utils/format'
import { Button } from '@/components/ui/button/button'
import { Input } from '@/components/ui/form/input'
import type { Role } from '../types'

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type FormValues = z.infer<typeof schema>

const defaultRoutes: Record<Role, string> = {
  tenant: paths.app.tenant.browse.getHref(),
  owner: paths.app.owner.dashboard.getHref(),
  admin: paths.app.admin.listings.getHref(),
}

interface LoginFormProps {
  onSwitchToRegister?: () => void
}

export function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const navigate = useNavigate()
  const login = useLogin()
  const authLogin = useAuthStore((s) => s.login)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    try {
      const data = await login.mutateAsync(values)
      const user = {
        id: data.user.id,
        email: data.user.email,
        name: data.user.full_name,
        role: data.user.role,
      }
      authLogin(data.tokens.accessToken, user)
      navigate(defaultRoutes[data.user.role])
    } catch (err) {
      setError('root', { message: getApiError(err) })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register('password')}
      />
      {errors.root && (
        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{errors.root.message}</p>
      )}
      <Button type="submit" variant="primary" block loading={isSubmitting}>
        Sign in
      </Button>
      {onSwitchToRegister && (
        <p className="text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="text-blue-600 hover:underline font-medium"
          >
            Sign up
          </button>
        </p>
      )}
    </form>
  )
}
