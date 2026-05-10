import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Spinner } from '@/components/ui/spinner/spinner'

const LandingPage = lazy(() => import('./routes/landing'))
const NotFoundPage = lazy(() => import('./routes/not-found'))
const LoginPage = lazy(() => import('./routes/auth/login'))
const RegisterPage = lazy(() => import('./routes/auth/register'))
const AppRoot = lazy(() => import('./routes/app/root'))
const BrowsePage = lazy(() => import('./routes/app/tenant/browse'))
const PropertyPage = lazy(() => import('./routes/app/tenant/property'))
const WishlistPage = lazy(() => import('./routes/app/tenant/wishlist'))
const VisitsPage = lazy(() => import('./routes/app/tenant/visits'))
const OwnerDashboardPage = lazy(() => import('./routes/app/owner/dashboard'))
const PostPropertyPage = lazy(() => import('./routes/app/owner/post'))
const OwnerListingsPage = lazy(() => import('./routes/app/owner/listings'))
const AdminListingsPage = lazy(() => import('./routes/app/admin/listings'))
const AdminUsersPage = lazy(() => import('./routes/app/admin/users'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Spinner size="lg" />
    </div>
  )
}

export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/app" element={<AppRoot />}>
          <Route index element={<Navigate to="/app/tenant/browse" replace />} />
          <Route path="tenant/browse" element={<BrowsePage />} />
          <Route path="tenant/browse/:id" element={<PropertyPage />} />
          <Route path="tenant/wishlist" element={<WishlistPage />} />
          <Route path="tenant/visits" element={<VisitsPage />} />
          <Route path="owner/dashboard" element={<OwnerDashboardPage />} />
          <Route path="owner/post" element={<PostPropertyPage />} />
          <Route path="owner/listings" element={<OwnerListingsPage />} />
          <Route path="admin/listings" element={<AdminListingsPage />} />
          <Route path="admin/users" element={<AdminUsersPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
