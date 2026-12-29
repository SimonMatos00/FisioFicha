import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AuthLayout from '../modules/Auth/components/AuthLayout.jsx'
import { useAuth } from '../modules/Auth/context/AuthContext.jsx'
import Login from '../modules/Auth/Login/Login.jsx'
import Signup from '../modules/Auth/Cadastro/Cadastro.jsx'

const PrivateRoutes = lazy(() => import('./PrivateRoutes.jsx'))

function Ready() {
  const { setReady } = useAuth()
  useEffect(() => { setReady(true) }, [setReady])
  return null
}

function RequireAuth({ children }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return (
    <Suspense fallback={null}>
      {children}
      <Ready />
    </Suspense>
  )
}

function GuestOnly({ children }) {
  const { user } = useAuth()
  const location = useLocation()
  return user ? <Navigate to={location.state?.from ?? "/"} replace /> : children
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        element={
          <GuestOnly>
            <AuthLayout />
          </GuestOnly>
        }
      >
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Signup />} />
      </Route>
      <Route path="*" element={<RequireAuth><PrivateRoutes /></RequireAuth>} />
    </Routes>
  )
}
