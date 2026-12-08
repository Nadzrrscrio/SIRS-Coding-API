import React, { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import LandingPage from './pages/Landing'
import HomeRegister from './auth/register'
import TryOutPage from './pages/TryOut'
import { isAdminAuthenticated } from './admin/auth/session'

const AdminLoginPage = lazy(() => import('./admin/login'))
const SimulasiPage = lazy(() => import('./admin/simulasi'))
const ManajemenPage = lazy(() => import('./admin/vendor'))

function PageLoader({ label = 'Memuat halaman...' }: { label?: string }) {
  return (
    <div className="sirs-page-loader" role="status" aria-live="polite">
      <span className="sirs-page-loader__spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

function RequireAdminAuth({ children }: { children: React.ReactElement }) {
  const location = useLocation()

  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return children
}

function AdminLoginRoute() {
  if (isAdminAuthenticated()) {
    return <Navigate to="/admin/simulasi" replace />
  }

  return (
    <Suspense fallback={<PageLoader label="Memuat Portal Login Admin..." />}>
      <AdminLoginPage />
    </Suspense>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public / Guest Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<HomeRegister />} />
        <Route path="/auth/register" element={<Navigate to="/register" replace />} />
        <Route path="/tryout" element={<TryOutPage />} />
        <Route path="/uji-coba" element={<Navigate to="/tryout" replace />} />
        <Route path="/ujicoba" element={<Navigate to="/tryout" replace />} />
        <Route path="/demo" element={<Navigate to="/tryout" replace />} />

        {/* Admin Login Entry Point (Direct URL only) */}
        <Route path="/admin/login" element={<AdminLoginRoute />} />
        <Route path="/login" element={<Navigate to="/admin/login" replace />} />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={<Navigate to="/admin/simulasi" replace />} />
        <Route
          path="/admin/simulasi"
          element={
            <RequireAdminAuth>
              <Suspense fallback={<PageLoader label="Memuat Pusat Simulasi..." />}>
                <SimulasiPage />
              </Suspense>
            </RequireAdminAuth>
          }
        />
        <Route
          path="/admin/simulasi/:patientId"
          element={
            <RequireAdminAuth>
              <Suspense fallback={<PageLoader label="Memuat Detail Pasien..." />}>
                <SimulasiPage />
              </Suspense>
            </RequireAdminAuth>
          }
        />
        <Route
          path="/admin/manajemen"
          element={
            <RequireAdminAuth>
              <Suspense fallback={<PageLoader label="Memuat Pusat Manajemen..." />}>
                <ManajemenPage />
              </Suspense>
            </RequireAdminAuth>
          }
        />
        <Route path="/admin/vendor" element={<Navigate to="/admin/manajemen" replace />} />

        {/* Fallback always lands on Landing Page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
