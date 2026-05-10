import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Home, Heart, Calendar, PlusSquare, List, Shield, Users } from 'lucide-react'
import { useAuthStore } from '@/features/auth/store'
import { paths } from '@/config/paths'
import { cn } from '@/utils/cn'
import type { Role } from '@/features/auth/types'

const navItems: Record<Role, { label: string; href: string; icon: React.ElementType }[]> = {
  tenant: [
    { label: 'Browse', href: paths.app.tenant.browse.getHref(), icon: Home },
    { label: 'Wishlist', href: paths.app.tenant.wishlist.getHref(), icon: Heart },
    { label: 'My Visits', href: paths.app.tenant.visits.getHref(), icon: Calendar },
  ],
  owner: [
    { label: 'Dashboard', href: paths.app.owner.dashboard.getHref(), icon: Home },
    { label: 'Post Property', href: paths.app.owner.post.getHref(), icon: PlusSquare },
    { label: 'My Listings', href: paths.app.owner.listings.getHref(), icon: List },
  ],
  admin: [
    { label: 'Listings', href: paths.app.admin.listings.getHref(), icon: Shield },
    { label: 'Users', href: paths.app.admin.users.getHref(), icon: Users },
  ],
}

const roleBadgeColors: Record<Role, string> = {
  tenant: 'bg-green-100 text-green-700',
  owner: 'bg-purple-100 text-purple-700',
  admin: 'bg-red-100 text-red-700',
}

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, role, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate(paths.home.getHref())
  }

  const items = role ? navItems[role] : []

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <span className="text-xl font-bold text-blue-600">DropBroker</span>
              <nav className="hidden md:flex items-center gap-1">
                {items.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                        )
                      }
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </NavLink>
                  )
                })}
              </nav>
            </div>
            <div className="flex items-center gap-3">
              {user && (
                <>
                  <span className="text-sm text-gray-700 hidden sm:block">{user.name}</span>
                  {role && (
                    <span
                      className={cn(
                        'text-xs px-2 py-0.5 rounded-full font-medium capitalize',
                        roleBadgeColors[role]
                      )}
                    >
                      {role}
                    </span>
                  )}
                </>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:block">Logout</span>
              </button>
            </div>
          </div>
          {/* Mobile nav */}
          <div className="md:hidden flex items-center gap-1 pb-2 overflow-x-auto">
            {items.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap',
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    )
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </NavLink>
              )
            })}
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
