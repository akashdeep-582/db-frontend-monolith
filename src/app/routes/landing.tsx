import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Home, ClipboardList, Calendar, ArrowRight, MapPin, BedDouble } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import { Dialog } from '@/components/ui/dialog/dialog'
import { LoginForm } from '@/features/auth/components/login-form'
import { RegisterForm } from '@/features/auth/components/register-form'
import { VerifyForm } from '@/features/auth/components/verify-form'
import { useAuthStore } from '@/features/auth/store'
import { paths } from '@/config/paths'

type Modal = 'login' | 'register' | 'verify' | null

const sampleProperties = [
  {
    title: '2BHK in Bandra West',
    location: 'Bandra West, Mumbai',
    price: '₹45,000/mo',
    type: 'Furnished',
    beds: 2,
    color: 'from-blue-400 to-blue-600',
  },
  {
    title: 'Studio in Koramangala',
    location: 'Koramangala, Bengaluru',
    price: '₹22,000/mo',
    type: 'Semi-Furnished',
    beds: 1,
    color: 'from-purple-400 to-purple-600',
  },
]

export default function LandingPage() {
  const [modal, setModal] = useState<Modal>(null)
  const [verifyEmail, setVerifyEmail] = useState('')
  const { token, role } = useAuthStore()
  const navigate = useNavigate()

  const handleGoToApp = () => {
    if (!token || !role) { setModal('login'); return }
    const routes = {
      tenant: paths.app.tenant.browse.getHref(),
      owner: paths.app.owner.dashboard.getHref(),
      admin: paths.app.admin.listings.getHref(),
    }
    navigate(routes[role])
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">DropBroker</span>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => setModal('login')}>
              Sign in
            </Button>
            <Button variant="primary" onClick={() => setModal('register')}>
              Get started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
                <MapPin className="h-4 w-4" />
                India&apos;s property rental platform
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Find your perfect place to{' '}
                <span className="text-blue-600">call home</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-lg">
                Browse thousands of verified rental properties across India. Connect directly with
                owners and book visits in minutes.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button variant="primary" size="lg" onClick={() => setModal('register')}>
                  Get started free
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => setModal('login')}>
                  Sign in
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  10,000+ listings
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                  Verified owners
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-purple-500" />
                  Free to use
                </span>
              </div>
            </div>
            {/* Property Cards Visual */}
            <div className="relative hidden lg:block">
              <div className="space-y-4">
                {sampleProperties.map((prop) => (
                  <div
                    key={prop.title}
                    className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex"
                  >
                    <div
                      className={`w-24 h-24 bg-gradient-to-br ${prop.color} flex-shrink-0 flex items-center justify-center`}
                    >
                      <Home className="h-8 w-8 text-white" />
                    </div>
                    <div className="p-4 flex-1">
                      <h3 className="font-semibold text-gray-900">{prop.title}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {prop.location}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="text-sm font-bold text-blue-600">{prop.price}</span>
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <BedDouble className="h-3.5 w-3.5" />
                          {prop.beds} bed
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          {prop.type}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Everything you need</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Whether you&apos;re looking for a place to rent or want to list your property, DropBroker has
              you covered.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Home,
                emoji: '🏠',
                title: 'Browse Listings',
                description:
                  'Search properties by city, type, furnishing, and price. Filter to find exactly what you need.',
                color: 'bg-blue-50 text-blue-600',
              },
              {
                icon: ClipboardList,
                emoji: '📋',
                title: 'List Your Property',
                description:
                  'Post your property in minutes with photos, details, and pricing. Reach thousands of potential tenants.',
                color: 'bg-green-50 text-green-600',
              },
              {
                icon: Calendar,
                emoji: '📅',
                title: 'Book Visits',
                description:
                  'Schedule property visits directly with owners. Track your visit requests and get real-time updates.',
                color: 'bg-purple-50 text-purple-600',
              },
            ].map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
                >
                  <div className={`inline-flex p-3 rounded-xl ${feature.color} mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.emoji} {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to find your next home?</h2>
          <p className="text-blue-100 mb-8">
            Join thousands of tenants and owners on DropBroker today.
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={handleGoToApp}
            className="bg-white text-blue-600 border-white hover:bg-blue-50 hover:text-blue-700"
          >
            Get started for free
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-lg font-bold text-blue-600">DropBroker</span>
          <p className="mt-2 text-sm text-gray-500">
            © {new Date().getFullYear()} DropBroker. India&apos;s property rental platform.
          </p>
        </div>
      </footer>

      {/* Auth Modals */}
      <Dialog
        title="Sign in to DropBroker"
        isOpen={modal === 'login'}
        onClose={() => setModal(null)}
        size="sm"
      >
        <LoginForm onSwitchToRegister={() => setModal('register')} />
      </Dialog>

      <Dialog
        title="Create your account"
        isOpen={modal === 'register'}
        onClose={() => setModal(null)}
        size="sm"
      >
        <RegisterForm
          onSuccess={(email) => {
            setVerifyEmail(email)
            setModal('verify')
          }}
          onSwitchToLogin={() => setModal('login')}
        />
      </Dialog>

      <Dialog
        title="Verify your email"
        isOpen={modal === 'verify'}
        onClose={() => setModal(null)}
        size="sm"
      >
        <VerifyForm
          email={verifyEmail}
          onSuccess={() => {
            setModal('login')
          }}
        />
      </Dialog>
    </div>
  )
}
