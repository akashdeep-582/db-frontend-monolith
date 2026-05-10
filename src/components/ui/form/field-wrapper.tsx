import { cn } from '@/utils/cn'
import { Label } from './label'
import { Error } from './error'

interface FieldWrapperProps {
  label?: string
  error?: string
  children: React.ReactNode
  className?: string
  htmlFor?: string
}

export function FieldWrapper({ label, error, children, className, htmlFor }: FieldWrapperProps) {
  return (
    <div className={cn('w-full', className)}>
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
      <Error message={error} />
    </div>
  )
}
