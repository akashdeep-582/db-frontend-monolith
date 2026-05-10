import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useVerifyEmail, useResendCode } from '../api'
import { getApiError } from '@/utils/format'
import { Button } from '@/components/ui/button/button'
import { Input } from '@/components/ui/form/input'

const schema = z.object({
  code: z.string().length(6, 'Code must be exactly 6 digits'),
})

type FormValues = z.infer<typeof schema>

interface VerifyFormProps {
  email: string
  onSuccess: () => void
}

export function VerifyForm({ email, onSuccess }: VerifyFormProps) {
  const verifyMutation = useVerifyEmail()
  const resendMutation = useResendCode()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    try {
      await verifyMutation.mutateAsync({ email, code: values.code })
      onSuccess()
    } catch (err) {
      setError('root', { message: getApiError(err) })
    }
  }

  const handleResend = async () => {
    try {
      await resendMutation.mutateAsync(email)
    } catch {
      // silent fail
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        We sent a 6-digit verification code to{' '}
        <span className="font-medium text-gray-900">{email}</span>
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Verification Code"
          placeholder="123456"
          maxLength={6}
          error={errors.code?.message}
          {...register('code')}
        />
        {errors.root && (
          <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{errors.root.message}</p>
        )}
        <Button type="submit" variant="primary" block loading={isSubmitting}>
          Verify Email
        </Button>
      </form>
      <div className="text-center">
        <button
          type="button"
          onClick={handleResend}
          disabled={resendMutation.isPending}
          className="text-sm text-blue-600 hover:underline disabled:opacity-50"
        >
          {resendMutation.isPending ? 'Sending...' : "Didn't receive it? Resend"}
        </button>
      </div>
    </div>
  )
}
