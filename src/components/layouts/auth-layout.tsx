import { Link } from 'react-router-dom'
import { paths } from '@/config/paths'

interface AuthLayoutProps {
  title: string
  subtitle?: string
  children: React.ReactNode
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to={paths.home.getHref()} className="flex justify-center mb-6">
          <span className="text-2xl font-bold text-blue-600">DropBroker</span>
        </Link>
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-center text-sm text-gray-600">{subtitle}</p>
        )}
      </div>
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm rounded-xl sm:px-10 border border-gray-200">
          {children}
        </div>
      </div>
    </div>
  )
}
