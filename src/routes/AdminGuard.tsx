import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { PageSpinner } from '../components/ui/Spinner'

export function AdminGuard() {
  const { isAdmin, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <PageSpinner />
      </div>
    )
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}
