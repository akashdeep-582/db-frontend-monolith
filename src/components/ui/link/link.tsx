import { Link as RouterLink, type LinkProps as RouterLinkProps } from 'react-router-dom'
import { cn } from '@/utils/cn'

interface LinkProps extends RouterLinkProps {
  variant?: 'default' | 'subtle'
}

export function Link({ variant = 'default', className, ...props }: LinkProps) {
  return (
    <RouterLink
      className={cn(
        variant === 'default' && 'text-blue-600 hover:text-blue-700 hover:underline',
        variant === 'subtle' && 'text-gray-600 hover:text-gray-900',
        className
      )}
      {...props}
    />
  )
}
