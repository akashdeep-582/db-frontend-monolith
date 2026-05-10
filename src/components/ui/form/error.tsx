import { cn } from '@/utils/cn'

interface ErrorProps {
  message?: string
  className?: string
}

export function Error({ message, className }: ErrorProps) {
  if (!message) return null
  return (
    <p className={cn('mt-1 text-sm text-red-600', className)}>{message}</p>
  )
}
