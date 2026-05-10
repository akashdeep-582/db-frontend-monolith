import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRegister } from '../api'
import { getApiError } from '@/utils/format'
import { Button } from '@/components/ui/button/button'
import { Input } from '@/components/ui/form/input'
import { Select } from '@/components/ui/form/select'

const schema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['tenant', 'owner']),
})

type FormValues = z.infer<typeof schema>

interface RegisterFormProps {
  onSuccess: (email: string) => void
  onSwitchToLogin?: () => void
}

export function RegisterForm({ onSuccess, onSwitchToLogin }: RegisterFormProps) {
  const registerMutation = useRegister()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'tenant' },
  })

  const onSubmit = async (values: FormValues) => {
    try {
      await registerMutation.mutateAsync(values)
      onSuccess(values.email)
    } catch (err) {
      setError('root', { message: getApiError(err) })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Full Name"
        placeholder="John Doe"
        error={errors.full_name?.message}
        {...register('full_name')}
      />
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Phone"
        type="tel"
        placeholder="+91 98765 43210"
        error={errors.phone?.message}
        {...register('phone')}
      />
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register('password')}
      />
      <Select
        label="I am a"
        error={errors.role?.message}
        {...register('role')}
        options={[
          { value: 'tenant', label: 'Tenant (Looking to rent)' },
          { value: 'owner', label: 'Owner (Listing property)' },
        ]}
      />
      {errors.root && (
        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{errors.root.message}</p>
      )}
      <Button type="submit" variant="primary" block loading={isSubmitting}>
        Create account
      </Button>
      {onSwitchToLogin && (
        <p className="text-center text-sm text-gray-500">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-blue-600 hover:underline font-medium"
          >
            Sign in
          </button>
        </p>
      )}
    </form>
  )
}
