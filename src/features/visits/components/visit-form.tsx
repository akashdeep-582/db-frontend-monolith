import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCreateVisit } from '../api'
import { getApiError } from '@/utils/format'
import { useNotificationsStore } from '@/components/ui/notifications/notifications-store'
import { Button } from '@/components/ui/button/button'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'

const schema = z.object({
  requested_date: z.string().min(1, 'Date is required'),
  requested_time: z.string().min(1, 'Time is required'),
  message: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface VisitFormProps {
  propertyId: string
  onSuccess?: () => void
}

export function VisitForm({ propertyId, onSuccess }: VisitFormProps) {
  const createVisit = useCreateVisit()
  const addNotification = useNotificationsStore((s) => s.addNotification)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    try {
      await createVisit.mutateAsync({
        property_id: propertyId,
        requested_date: values.requested_date,
        requested_time: values.requested_time,
        message: values.message ?? undefined,
      })
      addNotification({ type: 'success', title: 'Visit requested!', message: 'The owner will review your request.' })
      reset()
      onSuccess?.()
    } catch (err) {
      setError('root', { message: getApiError(err) })
      addNotification({ type: 'error', title: 'Failed to request visit' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Preferred Date"
        type="date"
        min={new Date().toISOString().split('T')[0]}
        error={errors.requested_date?.message}
        {...register('requested_date')}
      />
      <Input
        label="Preferred Time"
        type="time"
        error={errors.requested_time?.message}
        {...register('requested_time')}
      />
      <Textarea
        label="Message (optional)"
        placeholder="Any specific questions or notes for the owner..."
        {...register('message')}
      />
      {errors.root && (
        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{errors.root.message}</p>
      )}
      <Button type="submit" variant="primary" block loading={isSubmitting}>
        Request Visit
      </Button>
    </form>
  )
}
